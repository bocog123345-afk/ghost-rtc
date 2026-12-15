(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const landing = $("landing");
  const chat = $("chat");
  const nameInput = $("nameInput");
  const primaryButton = $("primaryButton");
  const primaryButtonText = $("primaryButtonText");
  const landingStatus = $("landingStatus");
  const messagesEl = $("messages");
  const messageInput = $("messageInput");
  const composer = $("composer");
  const sendButton = $("sendButton");
  const inviteBar = $("inviteBar");
  const inviteInput = $("inviteInput");
  const copyButton = $("copyButton");
  const shareButton = $("shareButton");
  const memberCount = $("memberCount");
  const membersButton = $("membersButton");
  const membersPanel = $("membersPanel");
  const membersList = $("membersList");
  const typingLine = $("typingLine");
  const statusDot = $("statusDot");
  const leaveButton = $("leaveButton");
  const wipeButton = $("wipeButton");

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const inviteParams = new URLSearchParams(window.location.hash.slice(1));
  const invitedRoomId = inviteParams.get("r") || "";
  const invitedKey = inviteParams.get("k") || "";
  const hasInvite = Boolean(invitedRoomId || invitedKey);
  const validInvite = /^ghost-[a-f0-9]{32}$/.test(invitedRoomId) && /^[A-Za-z0-9_-]{43}$/.test(invitedKey);

  let role = null; // "host" | "guest"
  let peer = null;
  let myId = "";
  let myName = "";
  let roomId = "";
  let roomKey = null;
  let inviteUrl = "";
  let hostConnection = null;
  let welcomed = false;
  let intentionalLeave = false;
  let ended = false;
  let lastTypingSentAt = 0;

  const connections = new Map(); // host: peerId -> { conn, name, ready, chain, stamps }
  const members = new Map(); // peerId -> name
  const seenMessageIds = new Set();
  const typingTimers = new Map();

  function randomName() {
    const suffix = Math.floor(1000 + Math.random() * 9000);
    return `GHOST-${suffix}`;
  }

  function cleanName(value) {
    const cleaned = String(value || "")
      .replace(/[\u0000-\u001f\u007f]/g, "")
      .trim()
      .slice(0, 24);
    return cleaned || randomName();
  }

  function bytesToBase64Url(bytes) {
    let binary = "";
    bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function base64UrlToBytes(value) {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const binary = atob(padded);
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  }

  function randomHex(byteLength) {
    const bytes = crypto.getRandomValues(new Uint8Array(byteLength));
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function createRoomKey() {
    const key = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      true,
      ["encrypt", "decrypt"]
    );
    const raw = new Uint8Array(await crypto.subtle.exportKey("raw", key));
    return { key, encoded: bytesToBase64Url(raw) };
  }

  async function importRoomKey(encoded) {
    const raw = base64UrlToBytes(encoded);
    if (raw.length !== 32) throw new Error("invalid-key");
    return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, ["encrypt", "decrypt"]);
  }

  async function encryptObject(value) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, additionalData: encoder.encode(roomId) },
      roomKey,
      encoder.encode(JSON.stringify(value))
    );
    return {
      v: 1,
      iv: bytesToBase64Url(iv),
      ct: bytesToBase64Url(new Uint8Array(ciphertext))
    };
  }

  async function decryptEnvelope(envelope) {
    if (!envelope || envelope.v !== 1 || typeof envelope.iv !== "string" || typeof envelope.ct !== "string") {
      throw new Error("invalid-envelope");
    }
    if (envelope.iv.length > 32 || envelope.ct.length > 12000) throw new Error("envelope-too-large");
    const plaintext = await crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: base64UrlToBytes(envelope.iv),
        additionalData: encoder.encode(roomId)
      },
      roomKey,
      base64UrlToBytes(envelope.ct)
    );
    return JSON.parse(decoder.decode(plaintext));
  }

  async function sendEncrypted(connection, value) {
    if (!connection || !connection.open) return false;
    try {
      connection.send(await encryptObject(value));
      return true;
    } catch {
      return false;
    }
  }

  async function broadcast(value, exceptPeerId = "") {
    const targets = [...connections.entries()]
      .filter(([peerId, entry]) => entry.ready && peerId !== exceptPeerId)
      .map(([, entry]) => entry.conn);
    await Promise.all(targets.map((connection) => sendEncrypted(connection, value)));
  }

  function setLandingStatus(text, isError = false) {
    landingStatus.textContent = text;
    landingStatus.classList.toggle("error", isError);
  }

  function setBusy(busy, text) {
    primaryButton.disabled = busy;
    nameInput.disabled = busy;
    if (text) primaryButtonText.textContent = text;
  }

  function formatTime(timestamp) {
    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date(timestamp || Date.now()));
  }

  function appendLine({ name, text, timestamp, own = false, system = false }) {
    const line = document.createElement("p");
    line.className = `message-line${own ? " own" : ""}${system ? " system-line" : ""}`;

    const time = document.createElement("span");
    time.className = "message-time";
    time.dir = "ltr";
    time.textContent = `[${formatTime(timestamp)}] `;

    const sender = document.createElement("span");
    sender.className = "message-name";
    sender.textContent = system ? "SYSTEM" : name;

    const arrow = document.createElement("span");
    arrow.className = "message-arrow";
    arrow.dir = "ltr";
    arrow.textContent = " > ";

    const body = document.createElement("span");
    body.className = "message-text";
    body.textContent = text;

    line.append(time, sender, arrow, body);
    messagesEl.appendChild(line);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendSystem(text) {
    appendLine({ text, system: true, timestamp: Date.now() });
  }

  function renderMembers() {
    memberCount.textContent = String(members.size || 1);
    membersList.replaceChildren();
    [...members.entries()]
      .sort((a, b) => a[1].localeCompare(b[1], "ar"))
      .forEach(([peerId, name]) => {
        const item = document.createElement("li");
        const suffix = peerId === myId ? " (أنت)" : peerId === roomId ? " (صاحب الغرفة)" : "";
        item.textContent = `${name}${suffix}`;
        membersList.appendChild(item);
      });
  }

  function setMembers(list) {
    members.clear();
    if (Array.isArray(list)) {
      list.slice(0, 100).forEach((member) => {
        if (member && typeof member.id === "string") {
          members.set(member.id, cleanName(member.name));
        }
      });
    }
    if (myId && !members.has(myId)) members.set(myId, myName);
    renderMembers();
  }

  function memberList() {
    return [...members.entries()].map(([id, name]) => ({ id, name }));
  }

  function showChat() {
    landing.classList.add("hidden");
    chat.classList.remove("hidden");
    statusDot.classList.remove("offline");
    renderMembers();
    window.setTimeout(() => messageInput.focus(), 80);
  }

  function resetToLanding(message, isError = false) {
    ended = true;
    intentionalLeave = true;
    try { hostConnection?.close(); } catch { /* already closed */ }
    connections.forEach(({ conn }) => { try { conn.close(); } catch { /* already closed */ } });
    try { peer?.destroy(); } catch { /* already destroyed */ }

    peer = null;
    hostConnection = null;
    connections.clear();
    members.clear();
    typingTimers.forEach((timer) => window.clearTimeout(timer));
    typingTimers.clear();
    typingLine.textContent = "";
    messagesEl.replaceChildren();
    messageInput.value = "";
    messageInput.disabled = false;
    sendButton.disabled = false;
    chat.classList.add("hidden");
    landing.classList.remove("hidden");
    inviteBar.classList.add("hidden");
    primaryButtonText.textContent = validInvite && role === "guest" ? "[ دخول الغرفة ]" : "[ إنشاء غرفة سرية ]";
    setBusy(false);
    setLandingStatus(message, isError);
    role = null;
    welcomed = false;
  }

  function peerErrorMessage(error) {
    const type = error?.type || "";
    if (type === "peer-unavailable") return "الغرفة غير موجودة أو صاحبها أغلق الصفحة. اطلب رابطاً جديداً.";
    if (type === "network" || type === "server-error" || type === "socket-error" || type === "socket-closed") {
      return "تعذر الاتصال بخادم الإشارة. تحقق من الإنترنت وحاول مرة ثانية.";
    }
    if (type === "browser-incompatible") return "متصفحك لا يدعم WebRTC. جرّب متصفحاً حديثاً.";
    if (type === "unavailable-id") return "حدث تعارض نادر في معرف الغرفة. حاول إنشاء غرفة جديدة.";
    return "تعذر فتح القناة السرية. حاول مرة ثانية.";
  }

  function makePeer(id) {
    return new Peer(id || undefined, { debug: 0 });
  }

  function waitForPeerOpen(instance, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = window.setTimeout(() => reject(new Error("peer-timeout")), timeoutMs);
      instance.once("open", (id) => {
        window.clearTimeout(timer);
        resolve(id);
      });
      instance.once("error", (error) => {
        window.clearTimeout(timer);
        reject(error);
      });
    });
  }

  async function createRoom() {
    role = "host";
    ended = false;
    intentionalLeave = false;
    myName = cleanName(nameInput.value);
    roomId = `ghost-${randomHex(16)}`;
    setBusy(true, "[ جارٍ إنشاء القناة... ]");
    setLandingStatus("> توليد مفتاح AES-256 وفتح غرفة WebRTC...");

    try {
      const generated = await createRoomKey();
      roomKey = generated.key;
      inviteUrl = `${window.location.origin}${window.location.pathname}#r=${roomId}&k=${generated.encoded}`;
      peer = makePeer(roomId);
      attachPeerEvents();
      myId = await waitForPeerOpen(peer);
      members.clear();
      members.set(myId, myName);
      inviteInput.value = inviteUrl;
      inviteBar.classList.remove("hidden");
      shareButton.classList.toggle("hidden", !navigator.share);
      leaveButton.textContent = "إغلاق الغرفة";
      showChat();
      appendSystem("الغرفة جاهزة ومشفرة. انسخ رابط الدعوة وأرسله بخصوصية لمن تريد دخوله.");
      appendSystem("لا توجد رسائل محفوظة، ومن يدخل لاحقاً لن يرى ما كُتب قبله.");
    } catch (error) {
      resetToLanding(peerErrorMessage(error), true);
    } finally {
      if (!chat.classList.contains("hidden")) setBusy(false, "[ إنشاء غرفة سرية ]");
    }
  }

  async function joinRoom() {
    if (!validInvite) {
      setLandingStatus("رابط الدعوة ناقص أو غير صحيح. اطلب الرابط كاملاً من صاحب الغرفة.", true);
      return;
    }

    role = "guest";
    ended = false;
    intentionalLeave = false;
    welcomed = false;
    myName = cleanName(nameInput.value);
    roomId = invitedRoomId;
    setBusy(true, "[ جارٍ الاتصال المشفر... ]");
    setLandingStatus("> التحقق من مفتاح الغرفة والاتصال بصاحبها...");

    try {
      roomKey = await importRoomKey(invitedKey);
      peer = makePeer();
      attachPeerEvents();
      myId = await waitForPeerOpen(peer);
      members.clear();
      members.set(myId, myName);

      const connection = peer.connect(roomId, {
        reliable: true,
        serialization: "json"
      });
      hostConnection = connection;
      attachGuestConnection(connection);

      await new Promise((resolve, reject) => {
        const timer = window.setTimeout(() => reject(new Error("room-timeout")), 20000);
        connection.once("open", () => {
          window.clearTimeout(timer);
          resolve();
        });
        connection.once("error", (error) => {
          window.clearTimeout(timer);
          reject(error);
        });
        peer.once("error", (error) => {
          window.clearTimeout(timer);
          reject(error);
        });
      });

      await sendEncrypted(connection, { kind: "hello", name: myName });
      leaveButton.textContent = "مغادرة";
      showChat();
      appendSystem("تم فتح اتصال WebRTC مباشر. بانتظار تأكيد صاحب الغرفة...");
    } catch (error) {
      const message = error?.message === "room-timeout"
        ? "لم يرد صاحب الغرفة. تأكد أنه ما زال داخل الصفحة ثم حاول ثانية."
        : peerErrorMessage(error);
      resetToLanding(message, true);
    } finally {
      if (!chat.classList.contains("hidden")) setBusy(false, "[ دخول الغرفة ]");
    }
  }

  function attachPeerEvents() {
    peer.on("connection", (connection) => {
      if (role !== "host") {
        connection.close();
        return;
      }
      attachHostConnection(connection);
    });

    peer.on("disconnected", () => {
      if (!ended && peer && !peer.destroyed) {
        statusDot.classList.add("offline");
        if (!chat.classList.contains("hidden")) appendSystem("انقطع اتصال الإشارة مؤقتاً، وجارٍ إعادة الاتصال...");
        window.setTimeout(() => {
          try { peer?.reconnect(); } catch { /* peer may have ended */ }
        }, 1200);
      }
    });

    peer.on("open", () => statusDot.classList.remove("offline"));

    peer.on("error", (error) => {
      if (ended) return;
      if (error?.type === "peer-unavailable" && role === "guest" && !welcomed) return; // joinRoom reports it.
      if (!chat.classList.contains("hidden")) {
        appendSystem(peerErrorMessage(error));
      }
    });
  }

  function queueConnectionData(entry, task) {
    entry.chain = entry.chain.then(task).catch(() => {});
  }

  function attachHostConnection(connection) {
    const entry = {
      conn: connection,
      name: "",
      ready: false,
      chain: Promise.resolve(),
      stamps: []
    };
    connections.set(connection.peer, entry);

    connection.on("data", (envelope) => {
      queueConnectionData(entry, async () => {
        let value;
        try {
          value = await decryptEnvelope(envelope);
        } catch {
          return; // Wrong key or malformed packet: reveal nothing.
        }

        if (value.kind === "hello" && !entry.ready) {
          entry.name = cleanName(value.name);
          entry.ready = true;
          members.set(connection.peer, entry.name);
          renderMembers();
          await sendEncrypted(connection, {
            kind: "welcome",
            members: memberList()
          });
          appendSystem(`انضم ${entry.name} إلى الغرفة.`);
          await broadcast({
            kind: "presence",
            members: memberList(),
            notice: `انضم ${entry.name} إلى الغرفة.`
          }, connection.peer);
          return;
        }

        if (!entry.ready) return;

        if (value.kind === "chat") {
          const now = Date.now();
          entry.stamps = entry.stamps.filter((stamp) => now - stamp < 10000);
          if (entry.stamps.length >= 30) return;
          entry.stamps.push(now);

          const text = String(value.text || "").trim().slice(0, 2000);
          const id = String(value.id || "").slice(0, 80);
          if (!text || !id || seenMessageIds.has(id)) return;
          seenMessageIds.add(id);

          const message = {
            kind: "chat",
            id,
            from: connection.peer,
            name: entry.name,
            text,
            ts: now
          };
          appendLine({ name: entry.name, text, timestamp: now });
          clearTyping(connection.peer);
          await broadcast(message);
          return;
        }

        if (value.kind === "typing") {
          await broadcast({
            kind: "typing",
            from: connection.peer,
            name: entry.name
          }, connection.peer);
          return;
        }

        if (value.kind === "bye") {
          connection.close();
        }
      });
    });

    const handleClose = async () => {
      const existing = connections.get(connection.peer);
      if (!existing) return;
      connections.delete(connection.peer);
      clearTyping(connection.peer);
      if (existing.ready && !ended) {
        members.delete(connection.peer);
        renderMembers();
        appendSystem(`غادر ${existing.name} الغرفة.`);
        await broadcast({
          kind: "presence",
          members: memberList(),
          notice: `غادر ${existing.name} الغرفة.`
        });
      }
    };

    connection.on("close", handleClose);
    connection.on("error", handleClose);
  }

  function attachGuestConnection(connection) {
    const entry = { chain: Promise.resolve() };

    connection.on("data", (envelope) => {
      queueConnectionData(entry, async () => {
        let value;
        try {
          value = await decryptEnvelope(envelope);
        } catch {
          return;
        }

        if (value.kind === "welcome") {
          welcomed = true;
          setMembers(value.members);
          appendSystem("تم تأكيد الدخول. هذه المحادثة مشفرة من الطرف إلى الطرف ولا تُحفظ.");
          return;
        }

        if (value.kind === "presence") {
          setMembers(value.members);
          if (value.notice) appendSystem(String(value.notice).slice(0, 160));
          return;
        }

        if (value.kind === "chat") {
          const id = String(value.id || "").slice(0, 80);
          if (!id || seenMessageIds.has(id)) return;
          seenMessageIds.add(id);
          clearTyping(value.from);
          appendLine({
            name: cleanName(value.name),
            text: String(value.text || "").slice(0, 2000),
            timestamp: Number(value.ts) || Date.now(),
            own: value.from === myId
          });
          return;
        }

        if (value.kind === "typing" && value.from !== myId) {
          showTyping(value.from, cleanName(value.name));
          return;
        }

        if (value.kind === "destroy") {
          resetToLanding("أغلق صاحب الغرفة القناة، واختفت الرسائل من هذه الصفحة.");
        }
      });
    });

    connection.on("close", () => {
      if (!intentionalLeave && !ended && role === "guest") {
        resetToLanding("انتهت الغرفة أو غادر صاحبها، واختفت الرسائل من هذه الصفحة.");
      }
    });
  }

  function showTyping(peerId, name) {
    if (!peerId) return;
    window.clearTimeout(typingTimers.get(peerId));
    typingTimers.set(peerId, window.setTimeout(() => clearTyping(peerId), 2600));
    typingLine.textContent = `> ${name} يكتب...`;
    typingLine.dataset.peerId = peerId;
  }

  function clearTyping(peerId) {
    if (!peerId) return;
    window.clearTimeout(typingTimers.get(peerId));
    typingTimers.delete(peerId);
    if (typingLine.dataset.peerId === peerId) {
      typingLine.textContent = "";
      delete typingLine.dataset.peerId;
    }
  }

  async function sendChat(text) {
    const cleanText = text.trim().slice(0, 2000);
    if (!cleanText || ended) return;
    const id = `${myId}-${Date.now()}-${randomHex(6)}`;
    seenMessageIds.add(id);

    if (role === "host") {
      const message = {
        kind: "chat",
        id,
        from: myId,
        name: myName,
        text: cleanText,
        ts: Date.now()
      };
      appendLine({ name: myName, text: cleanText, timestamp: message.ts, own: true });
      await broadcast(message);
      return;
    }

    appendLine({ name: myName, text: cleanText, timestamp: Date.now(), own: true });
    const sent = await sendEncrypted(hostConnection, { kind: "chat", id, text: cleanText });
    if (!sent) appendSystem("تعذر إرسال الرسالة؛ الاتصال بصاحب الغرفة غير جاهز.");
  }

  primaryButton.addEventListener("click", () => {
    if (hasInvite) joinRoom();
    else createRoom();
  });

  nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") primaryButton.click();
  });

  composer.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = messageInput.value;
    if (!text.trim()) return;
    messageInput.value = "";
    messageInput.style.height = "auto";
    await sendChat(text);
    messageInput.focus();
  });

  messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      composer.requestSubmit();
    }
  });

  messageInput.addEventListener("input", async () => {
    messageInput.style.height = "auto";
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 150)}px`;

    const now = Date.now();
    if (now - lastTypingSentAt < 2000 || !messageInput.value.trim()) return;
    lastTypingSentAt = now;
    if (role === "host") {
      await broadcast({ kind: "typing", from: myId, name: myName });
    } else if (role === "guest") {
      await sendEncrypted(hostConnection, { kind: "typing" });
    }
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      copyButton.textContent = "تم النسخ ✓";
    } catch {
      inviteInput.select();
      document.execCommand("copy");
      copyButton.textContent = "تم النسخ ✓";
    }
    window.setTimeout(() => { copyButton.textContent = "نسخ الرابط"; }, 1800);
  });

  shareButton.addEventListener("click", async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: "GHOST//ROOM",
        text: "ادخل غرفتي السرية:",
        url: inviteUrl
      });
    } catch { /* user cancelled */ }
  });

  membersButton.addEventListener("click", () => {
    const open = membersPanel.classList.toggle("open");
    membersButton.setAttribute("aria-expanded", String(open));
  });

  wipeButton.addEventListener("click", () => {
    messagesEl.replaceChildren();
    typingLine.textContent = "";
    appendSystem("تم مسح الرسائل من شاشتك فقط.");
  });

  leaveButton.addEventListener("click", async () => {
    if (role === "host") {
      const guestCount = [...connections.values()].filter((entry) => entry.ready).length;
      if (guestCount && !window.confirm("إغلاق الغرفة سينهي المحادثة عند الجميع. متأكد؟")) return;
      await broadcast({ kind: "destroy" });
      window.setTimeout(() => resetToLanding("أغلقت الغرفة، واختفت الرسائل من هذه الصفحة."), 250);
      return;
    }
    await sendEncrypted(hostConnection, { kind: "bye" });
    resetToLanding("غادرت الغرفة، واختفت الرسائل من هذه الصفحة.");
  });

  window.addEventListener("beforeunload", (event) => {
    if (role === "host" && [...connections.values()].some((entry) => entry.ready)) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  if (hasInvite) {
    primaryButtonText.textContent = "[ دخول الغرفة ]";
    if (validInvite) {
      setLandingStatus("> تم العثور على دعوة مشفرة. اختر اسماً مستعاراً ثم ادخل.");
    } else {
      primaryButton.disabled = true;
      setLandingStatus("رابط الدعوة ناقص أو غير صحيح. اطلب الرابط كاملاً من صاحب الغرفة.", true);
    }
  }

  // Subtle terminal rain. It carries no data and stops for reduced-motion users.
  const canvas = $("rain");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && canvas) {
    const context = canvas.getContext("2d");
    const glyphs = "01<>/\\{}[]#$%*+=?GHOSTRTC";
    let columns = [];
    const fontSize = 15;

    function resizeRain() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.ceil(canvas.width / fontSize);
      columns = Array.from({ length: count }, () => Math.floor(Math.random() * -60));
    }

    function drawRain() {
      context.fillStyle = "rgba(0, 0, 0, 0.12)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#00ff66";
      context.font = `${fontSize}px monospace`;
      columns.forEach((y, index) => {
        const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        context.fillText(glyph, index * fontSize, y * fontSize);
        columns[index] = y * fontSize > canvas.height && Math.random() > 0.976 ? 0 : y + 1;
      });
    }

    resizeRain();
    window.addEventListener("resize", resizeRain);
    window.setInterval(drawRain, 75);
  }
})();
