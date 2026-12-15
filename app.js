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
  const menuButton = $("menuButton");
  const menuPanel = $("menuPanel");
  const menuClose = $("menuClose");
  const membersList = $("membersList");
  const typingLine = $("typingLine");
  const statusDot = $("statusDot");
  const leaveButton = $("leaveButton");
  const wipeButton = $("wipeButton");


  const STRINGS = {
    ar: {
      title: "GHOST//ROOM — غرفة سرية",
      tagline: "غرفة محادثة سرية، مباشرة بين المتصفحات.",
      nameLabel: "> اسمك المستعار (اختياري)",
      createRoom: "[ إنشاء غرفة سرية ]",
      joinRoom: "[ دخول الغرفة ]",
      creating: "[ جارٍ إنشاء القناة... ]",
      connecting: "[ جارٍ الاتصال المشفر... ]",
      retrying: "> لم ينجح الاتصال الأول، أعيد المحاولة عبر خادم وسيط...",
      generatingKey: "> توليد مفتاح التشفير وفتح غرفة WebRTC...",
      checkingKey: "> التحقق من مفتاح الغرفة والاتصال بصاحبها...",
      inviteFound: "> تم العثور على دعوة مشفرة. اختر اسماً مستعاراً ثم ادخل.",
      invalidInvite: "رابط الدعوة ناقص أو غير صحيح. اطلب الرابط كاملاً من صاحب الغرفة.",
      securityNote: "<strong>تنبيه مهم:</strong> رابط الدعوة يحتوي مفتاح التشفير نفسه. أي شخص يملك الرابط يقدر يدخل ويقرأ، فأرسله بخصوصية ولا تنشره. الرسائل لا تُحفظ في قاعدة بيانات، لكن أي مشارك يقدر ينسخها أو يصوّر الشاشة. وإذا فشل الاتصال المباشر تمر الرسائل المشفرة عبر وسيط عام لا يقدر يقرأها، وقد يحتفظ بالنص المشفر مؤقتاً.",
      footer: "no accounts · no tracking · messages vanish when the room closes",
      members: "الأعضاء",
      menu: "القائمة",
      hideMenu: "إخفاء القائمة",
      wipe: "مسح فوري",
      leave: "مغادرة",
      closeRoom: "إغلاق الغرفة",
      inviteLabel: "> رابط الدعوة السري:",
      copyLink: "نسخ الرابط",
      copied: "تم النسخ ✓",
      share: "مشاركة",
      shareText: "ادخل غرفتي السرية:",
      send: "[ إرسال ]",
      messagePlaceholder: "اكتب رسالتك المشفرة...",
      membersNote: "صاحب الغرفة لازم يبقى داخل الصفحة. إذا أغلقها تنتهي الغرفة وتختفي الرسائل من الجميع.",
      you: " (أنت)",
      hostSuffix: " (صاحب الغرفة)",
      roomReady: "الغرفة جاهزة ومشفرة. انسخ رابط الدعوة وأرسله بخصوصية لمن تريد دخوله.",
      noHistory: "لا توجد رسائل محفوظة، ومن يدخل لاحقاً لن يرى ما كُتب قبله.",
      waitingHost: "تم فتح اتصال WebRTC مباشر. بانتظار تأكيد صاحب الغرفة...",
      welcome: "تم تأكيد الدخول. هذه المحادثة مشفرة من الطرف إلى الطرف ولا تُحفظ.",
      joined: "انضم {name} إلى الغرفة.",
      left: "غادر {name} الغرفة.",
      typing: "> {name} يكتب...",
      signalingLost: "انقطع اتصال الإشارة مؤقتاً، وجارٍ إعادة الاتصال...",
      sendFailed: "تعذر إرسال الرسالة؛ الاتصال بصاحب الغرفة غير جاهز.",
      wiped: "تم مسح الرسائل من شاشتك فقط.",
      hostClosed: "أغلق صاحب الغرفة القناة، واختفت الرسائل من هذه الصفحة.",
      roomEnded: "انتهت الغرفة أو غادر صاحبها، واختفت الرسائل من هذه الصفحة.",
      youClosed: "أغلقت الغرفة، واختفت الرسائل من هذه الصفحة.",
      youLeft: "غادرت الغرفة، واختفت الرسائل من هذه الصفحة.",
      confirmClose: "إغلاق الغرفة سينهي المحادثة عند الجميع. متأكد؟",
      errPeerUnavailable: "الغرفة غير موجودة أو صاحبها أغلق الصفحة. اطلب رابطاً جديداً.",
      errNetwork: "تعذر الاتصال بخادم الإشارة. تحقق من الإنترنت وحاول مرة ثانية.",
      errBrowser: "متصفحك لا يدعم WebRTC. جرّب متصفحاً حديثاً.",
      errIdTaken: "حدث تعارض نادر في معرف الغرفة. حاول إنشاء غرفة جديدة.",
      errGeneric: "تعذر فتح القناة السرية. حاول مرة ثانية.",
      errHostTimeout: "لم يرد صاحب الغرفة. تأكد أنه ما زال داخل الصفحة ثم حاول ثانية.",
      relayUnavailable: "تعذر فتح المسار الاحتياطي، لكن الدخول المباشر ما زال متاحاً."
    },
    en: {
      title: "GHOST//ROOM — Secret Room",
      tagline: "A secret chat room, directly between browsers.",
      nameLabel: "> Your alias (optional)",
      createRoom: "[ Create secret room ]",
      joinRoom: "[ Join room ]",
      creating: "[ Creating channel... ]",
      connecting: "[ Connecting securely... ]",
      retrying: "> First connection failed, retrying through a relay server...",
      generatingKey: "> Generating encryption key and opening a WebRTC room...",
      checkingKey: "> Verifying the room key and connecting to the host...",
      inviteFound: "> Encrypted invite found. Pick an alias, then join.",
      invalidInvite: "The invite link is incomplete or invalid. Ask the host for the full link.",
      securityNote: "<strong>Important:</strong> The invite link contains the encryption key itself. Anyone with the link can join and read, so send it privately and never post it publicly. Messages are not stored in any database, but any participant can copy them or screenshot the screen. If a direct connection fails, encrypted messages pass through a public relay that cannot read them and may cache the ciphertext briefly.",
      footer: "no accounts · no tracking · messages vanish when the room closes",
      members: "Members",
      menu: "Menu",
      hideMenu: "Hide menu",
      wipe: "Wipe now",
      leave: "Leave",
      closeRoom: "Close room",
      inviteLabel: "> Secret invite link:",
      copyLink: "Copy link",
      copied: "Copied ✓",
      share: "Share",
      shareText: "Join my secret room:",
      send: "[ Send ]",
      messagePlaceholder: "Type your encrypted message...",
      membersNote: "The host must stay on this page. If they close it, the room ends and messages disappear for everyone.",
      you: " (you)",
      hostSuffix: " (host)",
      roomReady: "Your encrypted room is ready. Copy the invite link and send it privately to whoever you want in.",
      noHistory: "No messages are saved, and anyone who joins later will not see what was written before.",
      waitingHost: "Direct WebRTC connection opened. Waiting for the host to confirm...",
      welcome: "Entry confirmed. This chat is end-to-end encrypted and is not saved.",
      joined: "{name} joined the room.",
      left: "{name} left the room.",
      typing: "> {name} is typing...",
      signalingLost: "Signaling connection dropped briefly, reconnecting...",
      sendFailed: "Message could not be sent; the connection to the host is not ready.",
      wiped: "Messages were wiped from your screen only.",
      hostClosed: "The host closed the channel, and the messages disappeared from this page.",
      roomEnded: "The room ended or the host left, and the messages disappeared from this page.",
      youClosed: "You closed the room, and the messages disappeared from this page.",
      youLeft: "You left the room, and the messages disappeared from this page.",
      confirmClose: "Closing the room will end the chat for everyone. Are you sure?",
      errPeerUnavailable: "The room does not exist or the host closed the page. Ask for a new link.",
      errNetwork: "Could not reach the signaling server. Check your connection and try again.",
      errBrowser: "Your browser does not support WebRTC. Try a modern browser.",
      errIdTaken: "A rare room ID conflict happened. Try creating a new room.",
      errGeneric: "Could not open the secret channel. Try again.",
      errHostTimeout: "The host did not respond. Make sure they are still on the page, then try again.",
      relayUnavailable: "The fallback path could not open, but direct joining is still available."
    }
  };
  let lang = "ar";
  function t(key, vars = {}) {
    let text = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.ar[key] || key;
    Object.entries(vars).forEach(([name, value]) => { text = text.replaceAll(`{${name}}`, value); });
    return text;
  }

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
  let heartbeatTimer = null;
  let lastHostSeenAt = 0;
  let relayClients = [];
  let relayBase = "";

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
        const suffix = peerId === myId ? t("you") : peerId === roomId ? t("hostSuffix") : "";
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
    relayClients.forEach((client) => { try { client.close(); } catch { /* already closed */ } });
    relayClients = [];
    try { nostrPool?.close(NOSTR_RELAYS); } catch { /* already closed */ }
    nostrPool = null;
    nostrKey = null;
    ntfySources.forEach((source) => { try { source.close(); } catch { /* already closed */ } });
    ntfySources.length = 0;
    window.clearInterval(heartbeatTimer);
    heartbeatTimer = null;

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
    menuPanel.classList.add("hidden");
    menuButton.setAttribute("aria-expanded", "false");
    primaryButtonText.textContent = validInvite && role === "guest" ? t("joinRoom") : t("createRoom");
    setBusy(false);
    setLandingStatus(message, isError);
    role = null;
    welcomed = false;
  }

  function peerErrorMessage(error) {
    const type = error?.type || "";
    if (type === "peer-unavailable") return t("errPeerUnavailable");
    if (type === "network" || type === "server-error" || type === "socket-error" || type === "socket-closed") {
      return t("errNetwork");
    }
    if (type === "browser-incompatible") return t("errBrowser");
    if (type === "unavailable-id") return t("errIdTaken");
    return t("errGeneric");
  }

  // --- Encrypted relay fallback (MQTT over WSS) ---
  // Used only when a direct WebRTC connection cannot be established (strict
  // NAT/firewall). Payloads are the same AES-256-GCM envelopes; the broker
  // sees ciphertext and connection metadata only, never message text.
  const RELAY_BROKERS = [
    { url: "wss://mqtt.eclipseprojects.io:443/mqtt" },
    { url: "wss://public.cloud.shiftr.io", username: "try", password: "try" },
    { url: "wss://broker.emqx.io:8084/mqtt" },
    { url: "wss://broker.hivemq.com:8884/mqtt" },
    { url: "wss://test.mosquitto.org:8081/mqtt" }
  ];

  function mqttString(value) {
    const bytes = encoder.encode(value);
    return [Math.floor(bytes.length / 256), bytes.length % 256, ...bytes];
  }
  function mqttRemainingLength(length) {
    const out = [];
    do {
      let byte = length % 128;
      length = Math.floor(length / 128);
      if (length > 0) byte |= 0x80;
      out.push(byte);
    } while (length > 0);
    return out;
  }
  function mqttPacket(header, body) {
    return new Uint8Array([header, ...mqttRemainingLength(body.length), ...body]);
  }

  class MqttClient {
    constructor(broker, clientId, willTopic, willPayload) {
      this.url = broker.url || broker;
      this.username = broker.username || "";
      this.password = broker.password || "";
      this.clientId = clientId;
      this.willTopic = willTopic;
      this.willPayload = willPayload;
      this.topics = new Set();
      this.onMessage = null;
      this.connected = false;
      this.intentionalClose = false;
      this.buffer = new Uint8Array(0);
      this.packetId = 1;
      this.pingTimer = null;
    }
    connect() {
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = window.setTimeout(() => {
          if (!settled) { settled = true; try { this.ws?.close(); } catch {} reject(new Error("relay-timeout")); }
        }, 4000);
        try {
          this.ws = new WebSocket(this.url, "mqtt");
        } catch (error) {
          window.clearTimeout(timer);
          reject(error);
          return;
        }
        this.ws.binaryType = "arraybuffer";
        this.ws.onopen = () => {
          const flags = 0x02 | (this.willTopic ? 0x04 : 0)
            | (this.username ? 0x80 : 0) | (this.password ? 0x40 : 0);
          const body = [
            ...mqttString("MQTT"), 4, flags, 0, 30,
            ...mqttString(this.clientId)
          ];
          if (this.willTopic) body.push(...mqttString(this.willTopic), ...mqttString(this.willPayload));
          if (this.username) body.push(...mqttString(this.username));
          if (this.password) body.push(...mqttString(this.password));
          this.ws.send(mqttPacket(0x10, body));
        };
        this.ws.onmessage = (event) => {
          const chunk = new Uint8Array(event.data);
          const merged = new Uint8Array(this.buffer.length + chunk.length);
          merged.set(this.buffer); merged.set(chunk, this.buffer.length);
          this.buffer = merged;
          this.drainPackets((type) => {
            if (type === 2 && !settled) {
              settled = true;
              window.clearTimeout(timer);
              this.connected = true;
              this.everConnected = true;
              this.topics.forEach((topic) => this.sendSubscribe(topic));
              window.clearInterval(this.pingTimer);
              this.pingTimer = window.setInterval(() => {
                if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(new Uint8Array([0xc0, 0x00]));
              }, 25000);
              resolve();
            }
          });
        };
        this.ws.onerror = () => {
          if (!settled) { settled = true; window.clearTimeout(timer); reject(new Error("relay-error")); }
        };
        this.ws.onclose = () => {
          this.connected = false;
          window.clearInterval(this.pingTimer);
          if (!settled) { settled = true; window.clearTimeout(timer); reject(new Error("relay-closed")); return; }
          if (!this.intentionalClose && !ended && this.everConnected) {
            window.setTimeout(() => { this.connect().catch(() => {}); }, 2500);
          }
        };
      });
    }
    drainPackets(onPacketType) {
      for (;;) {
        if (this.buffer.length < 2) return;
        let multiplier = 1, remaining = 0, index = 1, digit;
        do {
          if (index >= this.buffer.length) return;
          digit = this.buffer[index++];
          remaining += (digit & 0x7f) * multiplier;
          multiplier *= 128;
        } while (digit & 0x80);
        if (this.buffer.length < index + remaining) return;
        const header = this.buffer[0];
        const body = this.buffer.slice(index, index + remaining);
        this.buffer = this.buffer.slice(index + remaining);
        const type = header >> 4;
        if (type === 3) {
          const topicLength = body[0] * 256 + body[1];
          const topic = decoder.decode(body.slice(2, 2 + topicLength));
          let offset = 2 + topicLength;
          if ((header & 0x06) !== 0) offset += 2;
          const payload = decoder.decode(body.slice(offset));
          this.onMessage?.(topic, payload);
        }
        onPacketType?.(type);
      }
    }
    sendSubscribe(topic) {
      const id = this.packetId++;
      const body = [Math.floor(id / 256), id % 256, ...mqttString(topic), 0];
      this.ws.send(mqttPacket(0x82, body));
    }
    subscribe(topic) {
      this.topics.add(topic);
      if (this.connected) this.sendSubscribe(topic);
    }
    publish(topic, payload) {
      if (this.ws?.readyState !== WebSocket.OPEN) return false;
      this.ws.send(mqttPacket(0x30, [...mqttString(topic), ...encoder.encode(payload)]));
      return true;
    }
    close() {
      this.intentionalClose = true;
      window.clearInterval(this.pingTimer);
      try {
        if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(new Uint8Array([0xe0, 0x00]));
        this.ws?.close();
      } catch { /* already closed */ }
    }
  }

  class RelayConnection {
    constructor(peerId, sendFn) {
      this.peer = peerId;
      this.open = true;
      this.handlers = {};
      this.sendFn = sendFn;
    }
    on(event, fn) { (this.handlers[event] ||= []).push(fn); return this; }
    once(event, fn) {
      const wrap = (...args) => { this.off(event, wrap); fn(...args); };
      return this.on(event, wrap);
    }
    off(event, fn) { this.handlers[event] = (this.handlers[event] || []).filter((f) => f !== fn); }
    emit(event, ...args) { (this.handlers[event] || []).slice().forEach((fn) => fn(...args)); }
    send(data) { return this.sendFn(data); }
    close() {
      if (!this.open) return;
      this.open = false;
      this.emit("close");
    }
  }

  async function relayTopicBase() {
    const digest = await crypto.subtle.digest("SHA-256", encoder.encode(roomId));
    const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
    return `ghostrtc/${hex.slice(0, 40)}`;
  }

  async function connectRelay(willTopic, willPayload) {
    let lastError = null;
    for (const broker of RELAY_BROKERS) {
      const client = new MqttClient(broker, `ghost-${randomHex(8)}`, willTopic, willPayload);
      try {
        await client.connect();
        relayClients.push(client);
        return client;
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error("relay-unavailable");
  }

  async function startHostRelay() {
    relayBase = await relayTopicBase();
    const results = await Promise.allSettled(RELAY_BROKERS.map(async (broker) => {
      const client = new MqttClient(broker, `ghost-${randomHex(8)}`,
        `${relayBase}/host-bye`, JSON.stringify({ from: roomId }));
      await client.connect();
      relayClients.push(client);
      return client;
    }));
    const clients = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
    if (!clients.length) throw new Error("relay-unavailable");
    clients.forEach((client) => {
    client.onMessage = (topic, payload) => {
      if (topic !== `${relayBase}/to-host`) return;
      let message;
      try { message = JSON.parse(payload); } catch { return; }
      const from = String(message.from || "");
      if (!/^guest-[a-f0-9]{16}$/.test(from)) return;
      if (message.will) {
        connections.get(from)?.conn.close();
        return;
      }
      let entry = connections.get(from);
      if (!entry) {
        const connection = new RelayConnection(from, (env) =>
          client.publish(`${relayBase}/to-guest/${from}`, JSON.stringify({ from: roomId, env })));
        attachHostConnection(connection);
        entry = connections.get(from);
      }
      entry.conn.emit("data", message.env);
    };
    client.subscribe(`${relayBase}/to-host`);
    });
  }

  async function joinViaRelay() {
    relayBase = await relayTopicBase();
    myId = `guest-${randomHex(8)}`;
    members.clear();
    members.set(myId, myName);
    const client = await connectRelay(
      `${relayBase}/to-host`,
      JSON.stringify({ from: myId, will: true })
    );
    const connection = new RelayConnection(roomId, (env) =>
      client.publish(`${relayBase}/to-host`, JSON.stringify({ from: myId, env })));
    hostConnection = connection;
    attachGuestConnection(connection);
    client.onMessage = (topic, payload) => {
      if (topic === `${relayBase}/host-bye`) {
        if (!intentionalLeave && !ended) resetToLanding(t("roomEnded"));
        return;
      }
      if (topic !== `${relayBase}/to-guest/${myId}`) return;
      let message;
      try { message = JSON.parse(payload); } catch { return; }
      connection.emit("data", message.env);
    };
    client.subscribe(`${relayBase}/to-guest/${myId}`);
    client.subscribe(`${relayBase}/host-bye`);
    await sendEncrypted(connection, { kind: "hello", name: myName });
    const deadline = Date.now() + 15000;
    while (!welcomed && Date.now() < deadline) {
      await new Promise((resolve) => window.setTimeout(resolve, 200));
    }
    if (!welcomed) throw new Error("room-timeout");
    return connection;
  }


  // --- Nostr relay fallback (ephemeral events, kind 21000) ---
  // Second fallback if MQTT brokers are unreachable. Events carry only the
  // same AES-256-GCM envelopes; relays cannot read message text and
  // ephemeral events are not stored by relays.
  const NOSTR_RELAYS = [
    "wss://relay.damus.io",
    "wss://nos.lol",
    "wss://relay.primal.net",
    "wss://offchain.pub"
  ];
  let nostrPool = null;
  let nostrKey = null;
  const seenNostrEvents = new Set();

  function nostrPublish(tag, payload) {
    if (!nostrPool || !nostrKey) return;
    try {
      const event = window.NostrTools.finalizeEvent({
        kind: 21000,
        created_at: Math.floor(Date.now() / 1000),
        tags: [["t", tag]],
        content: JSON.stringify(payload)
      }, nostrKey);
      seenNostrEvents.add(event.id);
      nostrPool.publish(NOSTR_RELAYS, event);
    } catch { /* relay unavailable */ }
  }

  function nostrSubscribe(tag, handler) {
    const sub = nostrPool.subscribeMany(NOSTR_RELAYS, {
      kinds: [21000],
      "#t": [tag],
      since: Math.floor(Date.now() / 1000) - 120
    }, {
      onevent(event) {
        if (seenNostrEvents.has(event.id)) return;
        seenNostrEvents.add(event.id);
        if (seenNostrEvents.size > 2000) seenNostrEvents.clear();
        let message;
        try { message = JSON.parse(event.content); } catch { return; }
        handler(message);
      }
    });
    return sub;
  }

  async function startHostNostr() {
    if (!window.NostrTools) throw new Error("nostr-unavailable");
    if (!relayBase) relayBase = await relayTopicBase();
    nostrKey = window.NostrTools.generateSecretKey();
    nostrPool = new window.NostrTools.SimplePool();
    const tag = `${relayBase.replace("/", "-")}-host`;
    nostrSubscribe(tag, (message) => {
      const from = String(message.from || "");
      if (!/^guest-[a-f0-9]{16}$/.test(from)) return;
      let entry = connections.get(from);
      if (!entry) {
        const guestTag = `${relayBase.replace("/", "-")}-g-${from}`;
        const connection = new RelayConnection(from, (env) =>
          nostrPublish(guestTag, { from: roomId, env }));
        attachHostConnection(connection);
        entry = connections.get(from);
      }
      entry.conn.emit("data", message.env);
    });
  }

  async function joinViaNostr() {
    if (!window.NostrTools) throw new Error("nostr-unavailable");
    relayBase = await relayTopicBase();
    myId = `guest-${randomHex(8)}`;
    members.clear();
    members.set(myId, myName);
    nostrKey = window.NostrTools.generateSecretKey();
    nostrPool = new window.NostrTools.SimplePool();
    const base = relayBase.replace("/", "-");
    const connection = new RelayConnection(roomId, (env) =>
      nostrPublish(`${base}-host`, { from: myId, env }));
    hostConnection = connection;
    attachGuestConnection(connection);
    nostrSubscribe(`${base}-g-${myId}`, (message) => {
      connection.emit("data", message.env);
    });
    // Give subscriptions a moment to reach relays before the hello.
    await new Promise((resolve) => window.setTimeout(resolve, 1500));
    await sendEncrypted(connection, { kind: "hello", name: myName });
    const deadline = Date.now() + 20000;
    while (!welcomed && Date.now() < deadline) {
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      if (!welcomed && Date.now() % 4000 < 300) {
        await sendEncrypted(connection, { kind: "hello", name: myName }).catch(() => {});
      }
    }
    if (!welcomed) throw new Error("room-timeout");
    return connection;
  }


  // --- ntfy HTTPS relay fallback ---
  // Plain HTTPS publish/subscribe, for networks that block WebSocket and
  // WebRTC. Payloads are AES-256-GCM envelopes; the relay only ever sees
  // ciphertext (which it may cache briefly) and connection metadata.
  const NTFY_BASE = "https://ntfy.sh";
  const ntfySources = [];
  const seenNtfyIds = new Set();

  function ntfyPublish(topic, payload) {
    fetch(`${NTFY_BASE}/${topic}`, {
      method: "POST",
      body: JSON.stringify(payload)
    }).catch(() => { /* relay unavailable */ });
  }

  function ntfySubscribe(topic, handler) {
    const since = Math.floor(Date.now() / 1000) - 30;
    const source = new EventSource(`${NTFY_BASE}/${topic}/sse?since=${since}`);
    source.onmessage = (event) => {
      let outer;
      try { outer = JSON.parse(event.data); } catch { return; }
      if (outer.event !== "message" || !outer.message) return;
      if (outer.id) {
        if (seenNtfyIds.has(outer.id)) return;
        seenNtfyIds.add(outer.id);
        if (seenNtfyIds.size > 2000) seenNtfyIds.clear();
      }
      let message;
      try { message = JSON.parse(outer.message); } catch { return; }
      handler(message);
    };
    ntfySources.push(source);
    return source;
  }

  async function startHostNtfy() {
    if (!relayBase) relayBase = await relayTopicBase();
    const base = relayBase.replace("/", "-");
    ntfySubscribe(`${base}-host`, (message) => {
      const from = String(message.from || "");
      if (!/^guest-[a-f0-9]{16}$/.test(from)) return;
      let entry = connections.get(from);
      if (!entry) {
        const connection = new RelayConnection(from, (env) =>
          ntfyPublish(`${base}-g-${from}`, { from: roomId, env }));
        attachHostConnection(connection);
        entry = connections.get(from);
      }
      entry.conn.emit("data", message.env);
    });
  }

  async function joinViaNtfy() {
    relayBase = await relayTopicBase();
    myId = `guest-${randomHex(8)}`;
    members.clear();
    members.set(myId, myName);
    const base = relayBase.replace("/", "-");
    const connection = new RelayConnection(roomId, (env) =>
      ntfyPublish(`${base}-host`, { from: myId, env }));
    hostConnection = connection;
    attachGuestConnection(connection);
    ntfySubscribe(`${base}-g-${myId}`, (message) => {
      connection.emit("data", message.env);
    });
    await new Promise((resolve) => window.setTimeout(resolve, 800));
    await sendEncrypted(connection, { kind: "hello", name: myName });
    const deadline = Date.now() + 15000;
    let lastHello = Date.now();
    while (!welcomed && Date.now() < deadline) {
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      if (!welcomed && Date.now() - lastHello > 4000) {
        lastHello = Date.now();
        await sendEncrypted(connection, { kind: "hello", name: myName }).catch(() => {});
      }
    }
    if (!welcomed) throw new Error("room-timeout");
    return connection;
  }

  async function iceServers() {
    const servers = [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" },
      {
        urls: ["turn:eu-0.turn.peerjs.com:3478", "turn:us-0.turn.peerjs.com:3478"],
        username: "peerjs",
        credential: "peerjsp"
      }
    ];
    try {
      // Open Relay Project static-auth TURN (public shared secret, documented
      // by the provider for embedding). Relays only encrypted traffic and
      // runs on 443/TCP so restrictive networks let it through.
      const username = String(Math.floor(Date.now() / 1000) + 6 * 3600);
      const key = await crypto.subtle.importKey(
        "raw", encoder.encode("openrelayprojectsecret"),
        { name: "HMAC", hash: "SHA-1" }, false, ["sign"]
      );
      const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(username));
      const credential = btoa(String.fromCharCode(...new Uint8Array(signature)));
      servers.push(
        { urls: "turn:staticauth.openrelay.metered.ca:80", username, credential },
        { urls: "turn:staticauth.openrelay.metered.ca:443", username, credential },
        { urls: "turn:staticauth.openrelay.metered.ca:443?transport=tcp", username, credential },
        { urls: "turns:staticauth.openrelay.metered.ca:443?transport=tcp", username, credential }
      );
    } catch { /* STUN + PeerJS TURN still available */ }
    return servers;
  }

  async function makePeer(id) {
    return new Peer(id || undefined, {
      debug: 0,
      config: { iceServers: await iceServers(), iceCandidatePoolSize: 4 }
    });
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
    setBusy(true, t("creating"));
    setLandingStatus(t("generatingKey"));

    try {
      const generated = await createRoomKey();
      roomKey = generated.key;
      inviteUrl = `${window.location.origin}${window.location.pathname}#r=${roomId}&k=${generated.encoded}`;
      peer = await makePeer(roomId);
      attachPeerEvents();
      myId = await waitForPeerOpen(peer);
      members.clear();
      members.set(myId, myName);
      inviteInput.value = inviteUrl;
      inviteBar.classList.remove("hidden");
      shareButton.classList.toggle("hidden", !navigator.share);
      leaveButton.textContent = t("closeRoom");
      showChat();
      appendSystem(t("roomReady"));
      appendSystem(t("noHistory"));
      startHostHeartbeat();
      Promise.allSettled([startHostRelay(), startHostNostr(), startHostNtfy()]).then((results) => {
        if (results.every((r) => r.status === "rejected")) appendSystem(t("relayUnavailable"));
      });
    } catch (error) {
      resetToLanding(peerErrorMessage(error), true);
    } finally {
      if (!chat.classList.contains("hidden")) setBusy(false, t("createRoom"));
    }
  }

  async function joinRoom() {
    if (!validInvite) {
      setLandingStatus(t("invalidInvite"), true);
      return;
    }

    role = "guest";
    ended = false;
    intentionalLeave = false;
    welcomed = false;
    myName = cleanName(nameInput.value);
    roomId = invitedRoomId;
    setBusy(true, t("connecting"));
    setLandingStatus(t("checkingKey"));

    try {
      roomKey = await importRoomKey(invitedKey);
      peer = await makePeer();
      attachPeerEvents();
      myId = await waitForPeerOpen(peer);
      members.clear();
      members.set(myId, myName);

      const tryConnect = async () => {
        const connection = peer.connect(roomId, {
          reliable: true,
          serialization: "json"
        });
        hostConnection = connection;
        attachGuestConnection(connection);
        await new Promise((resolve, reject) => {
          const timer = window.setTimeout(() => reject(new Error("room-timeout")), 12000);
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
        return connection;
      };

      let connection;
      try {
        connection = await tryConnect();
        await sendEncrypted(connection, { kind: "hello", name: myName });
      } catch (firstError) {
        setLandingStatus(t("retrying"));
        try { hostConnection?.close(); } catch { /* already closed */ }
        try { peer?.destroy(); } catch { /* already destroyed */ }
        peer = null;
        try {
          connection = await joinViaNtfy();
        } catch {
          setLandingStatus(t("retrying"));
          try {
            connection = await joinViaRelay();
          } catch {
            connection = await joinViaNostr();
          }
        }
      }
      leaveButton.textContent = t("leave");
      showChat();
      startGuestHeartbeat();
      appendSystem(t("waitingHost"));
    } catch (error) {
      const message = error?.message === "room-timeout"
        ? t("errHostTimeout")
        : peerErrorMessage(error);
      resetToLanding(message, true);
    } finally {
      if (!chat.classList.contains("hidden")) setBusy(false, t("joinRoom"));
    }
  }

  function startHostHeartbeat() {
    window.clearInterval(heartbeatTimer);
    heartbeatTimer = window.setInterval(() => {
      if (ended || role !== "host") return;
      broadcast({ kind: "heartbeat" }).catch(() => {});
      const now = Date.now();
      connections.forEach((entry) => {
        if (entry.conn instanceof RelayConnection && now - entry.lastSeen > 65000) {
          entry.conn.close();
        }
      });
    }, 20000);
  }

  function startGuestHeartbeat() {
    window.clearInterval(heartbeatTimer);
    lastHostSeenAt = Date.now();
    heartbeatTimer = window.setInterval(() => {
      if (ended || role !== "guest" || !hostConnection) return;
      sendEncrypted(hostConnection, { kind: "ping" }).catch(() => {});
      if (welcomed && Date.now() - lastHostSeenAt > 75000) {
        resetToLanding(t("roomEnded"));
      }
    }, 20000);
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
        if (!chat.classList.contains("hidden")) appendSystem(t("signalingLost"));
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
      lastSeen: Date.now(),
      chain: Promise.resolve(),
      stamps: []
    };
    connections.set(connection.peer, entry);

    connection.on("data", (envelope) => {
      entry.lastSeen = Date.now();
      queueConnectionData(entry, async () => {
        let value;
        try {
          value = await decryptEnvelope(envelope);
        } catch {
          return; // Wrong key or malformed packet: reveal nothing.
        }
        if (value.kind === "ping") return;

        if (value.kind === "hello" && !entry.ready) {
          entry.name = cleanName(value.name);
          entry.ready = true;
          members.set(connection.peer, entry.name);
          renderMembers();
          await sendEncrypted(connection, {
            kind: "welcome",
            members: memberList()
          });
          appendSystem(t("joined", { name: entry.name }));
          await broadcast({
            kind: "presence",
            members: memberList(),
            noticeKind: "joined", noticeName: entry.name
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
      if (!existing || existing.conn !== connection) return;
      connections.delete(connection.peer);
      clearTyping(connection.peer);
      if (existing.ready && !ended) {
        members.delete(connection.peer);
        renderMembers();
        appendSystem(t("left", { name: existing.name }));
        await broadcast({
          kind: "presence",
          members: memberList(),
          noticeKind: "left", noticeName: existing.name
        });
      }
    };

    connection.on("close", handleClose);
    connection.on("error", handleClose);
  }

  function attachGuestConnection(connection) {
    const entry = { chain: Promise.resolve() };

    connection.on("data", (envelope) => {
      lastHostSeenAt = Date.now();
      queueConnectionData(entry, async () => {
        let value;
        try {
          value = await decryptEnvelope(envelope);
        } catch {
          return;
        }
        if (value.kind === "heartbeat") return;

        if (value.kind === "welcome") {
          welcomed = true;
          setMembers(value.members);
          appendSystem(t("welcome"));
          return;
        }

        if (value.kind === "presence") {
          setMembers(value.members);
          if (value.noticeKind) appendSystem(t(value.noticeKind, { name: cleanName(value.noticeName) }));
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
          resetToLanding(t("hostClosed"));
        }
      });
    });

    connection.on("close", () => {
      if (!intentionalLeave && !ended && role === "guest") {
        resetToLanding(t("roomEnded"));
      }
    });
  }

  function showTyping(peerId, name) {
    if (!peerId) return;
    window.clearTimeout(typingTimers.get(peerId));
    typingTimers.set(peerId, window.setTimeout(() => clearTyping(peerId), 2600));
    typingLine.textContent = t("typing", { name });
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
    if (!sent) appendSystem(t("sendFailed"));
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
      copyButton.textContent = t("copied");
    } catch {
      inviteInput.select();
      document.execCommand("copy");
      copyButton.textContent = t("copied");
    }
    window.setTimeout(() => { copyButton.textContent = t("copyLink"); }, 1800);
  });

  shareButton.addEventListener("click", async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: "GHOST//ROOM",
        text: t("shareText"),
        url: inviteUrl
      });
    } catch { /* user cancelled */ }
  });

  function setMenuOpen(open) {
    menuPanel.classList.toggle("hidden", !open);
    menuButton.setAttribute("aria-expanded", String(open));
  }
  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setMenuOpen(menuPanel.classList.contains("hidden"));
  });
  menuClose.addEventListener("click", () => setMenuOpen(false));
  menuPanel.addEventListener("click", (event) => event.stopPropagation());
  document.addEventListener("click", () => {
    if (!menuPanel.classList.contains("hidden")) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  });

  wipeButton.addEventListener("click", () => {
    setMenuOpen(false);
    messagesEl.replaceChildren();
    typingLine.textContent = "";
    appendSystem(t("wiped"));
  });

  leaveButton.addEventListener("click", async () => {
    if (role === "host") {
      const guestCount = [...connections.values()].filter((entry) => entry.ready).length;
      if (guestCount && !window.confirm(t("confirmClose"))) return;
      await broadcast({ kind: "destroy" });
      window.setTimeout(() => resetToLanding(t("youClosed")), 250);
      return;
    }
    await sendEncrypted(hostConnection, { kind: "bye" });
    resetToLanding(t("youLeft"));
  });

  window.addEventListener("beforeunload", (event) => {
    if (role === "host" && [...connections.values()].some((entry) => entry.ready)) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  if (hasInvite) {
    primaryButtonText.textContent = t("joinRoom");
    if (validInvite) {
      setLandingStatus(t("inviteFound"));
    } else {
      primaryButton.disabled = true;
      setLandingStatus(t("invalidInvite"), true);
    }
  }


  function applyLanguage(nextLang) {
    lang = nextLang === "en" ? "en" : "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    $("tagline").textContent = t("tagline");
    $("nameLabel").textContent = t("nameLabel");
    $("securityNote").innerHTML = t("securityNote");
    $("footerLine").textContent = t("footer");
    $("inviteLabel").textContent = t("inviteLabel");
    $("membersNote").textContent = t("membersNote");
    $("menuTitle").textContent = t("menu");
    menuButton.setAttribute("aria-label", t("menu"));
    menuClose.setAttribute("aria-label", t("hideMenu"));
    wipeButton.textContent = t("wipe");
    leaveButton.textContent = role === "host" ? t("closeRoom") : t("leave");
    copyButton.textContent = t("copyLink");
    shareButton.textContent = t("share");
    sendButton.textContent = t("send");
    messageInput.placeholder = t("messagePlaceholder");
    $("langAr").classList.toggle("active", lang === "ar");
    $("langEn").classList.toggle("active", lang === "en");
    if (!primaryButton.disabled) {
      primaryButtonText.textContent = hasInvite ? t("joinRoom") : t("createRoom");
    }
    renderMembers();
  }
  $("langAr").addEventListener("click", () => applyLanguage("ar"));
  $("langEn").addEventListener("click", () => applyLanguage("en"));
  applyLanguage("ar");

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
