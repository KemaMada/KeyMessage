var i18n = {};

i18n.translations = {
  en: {
    boot_1: "Booting secure environment...",
    boot_2: "Loading cryptographic modules...",
    boot_3: "RSA-2048 keys ready.",
    boot_4: "AES-256-GCM engine online.",
    boot_5: "WebRTC stack initialized.",
    boot_6: "WebSocket relay connected.",
    spec_title: "Protocol Specification",
    section_1: "1. Identity",
    desc_1a: "Each device generates an <span class=\"key\">RSA-2048</span> keypair on first launch.",
    desc_1b: "<span class=\"key\">Seed phrase</span>: 12 words -- recoverable wallet-style identity.",
    desc_1c: "<span class=\"key\">nodeId</span> = SHA-256(publicKey)[:40] (hex)",
    desc_1d: "Identity persisted in <span class=\"val-cyan\">EncryptedSharedPreferences</span>.",
    section_2: "2. Relay Connection",
    desc_2a: "Relay responds: <span class=\"val-cyan\">{type: \"peers\", list: [...]}</span>",
    desc_2b: "Relay broadcasts: <span class=\"val-cyan\">{type: \"peer_online\", nodeId: A}</span>",
    section_3: "3. Contact Discovery",
    desc_3a: "QR code contains: <span class=\"val-cyan\">Name|PublicKey</span>",
    desc_3b: "Scanner adds contact locally and sends <span class=\"key\">contact_exchange</span> via relay.",
    desc_3c: "Both sides call <span class=\"val-cyan\">checkContactOnline()</span> to trigger WebRTC.",
    section_4: "4. WebRTC Negotiation",
    desc_4a: "The peer with the <span class=\"key\">lower nodeId</span> creates the Offer.",
    desc_4b: "If both nodeIds are greater than the peer's, they wait for the peer to initiate.",
    section_5: "5. Message Encryption",
    desc_5a: "Hybrid encryption: <span class=\"key\">RSA + AES-256-GCM</span>",
    desc_5b: "1. Generate random <span class=\"val\">256-bit AES key</span>",
    desc_5c: "2. Encrypt message with <span class=\"val\">AES-256-GCM</span> (12-byte nonce)",
    desc_5d: "3. Encrypt AES key with <span class=\"val\">RSA-OAEP</span> (destination public key)",
    desc_5e: "4. Format: <span class=\"val-cyan\">base64(aes_key).base64(iv).base64(ciphertext)</span>",
    desc_5f: "Sent via DataChannel:",
    desc_5g: "ACK response:",
    section_6: "6. Message Queue",
    desc_6a: "If WebRTC is not yet connected, messages are queued with <span class=\"key\">SENDING</span> status.",
    desc_6b: "When WebRTC connects, <span class=\"val-cyan\">retryQueuedMessages()</span> re-sends them.",
    section_7: "7. Contact Exchange (fallback)",
    desc_7a: "If a decrypted message starts with <span class=\"val-cyan\">[CONTACT_EXCHANGE]</span>,",
    desc_7b: "it is processed as a contact exchange even if the relay was unavailable.",
    releases_title: "Releases",
    releases_empty: "> No releases published yet. Check back soon.",
    releases_ls: "ls releases/",
    sysinfo_title: "System Info",
    sys_app: "Application",
    sys_dev: "Developer",
    sys_relay: "Signaling Relay",
    sys_stun: "STUN/TURN",
    sys_enc: "Encryption",
    sys_transport: "Transport",
    sys_status: "Status",
    sys_status_val: "active",
    header_title: "KeyMessage v1.0.0 - P2P Encrypted Messenger",
    prompt_root: "[root@keymessage ~]#",
    relay_box_1: "Relay: km-signaling (ws://13.140.155.230:3001)",
    relay_box_2: "Only forwards signaling messages:",
    relay_box_3: "- peer_online / peer_offline (presence)",
    relay_box_4: "- sdp (offers/answers)",
    relay_box_5: "- ice (candidates)",
    relay_box_6: "- contact_exchange",
    relay_box_7: "No message storage",
    relay_box_8: "No chat message forwarding",
    footer_proto: "Protocol v1.0.0",
    footer_tag: "P2P Encrypted Messaging",
    download_btn: "[ download ]",
    no_releases: "> No releases published yet."
  },
  es: {
    boot_1: "Iniciando entorno seguro...",
    boot_2: "Cargando modulos criptograficos...",
    boot_3: "Claves RSA-2048 listas.",
    boot_4: "Motor AES-256-GCM en linea.",
    boot_5: "Stack WebRTC inicializado.",
    boot_6: "Relevo WebSocket conectado.",
    spec_title: "Especificacion del Protocolo",
    section_1: "1. Identidad",
    desc_1a: "Cada dispositivo genera un par de claves <span class=\"key\">RSA-2048</span> al primer inicio.",
    desc_1b: "<span class=\"key\">Frase semilla</span>: 12 palabras -- identidad recuperable estilo wallet.",
    desc_1c: "<span class=\"key\">nodeId</span> = SHA-256(publicKey)[:40] (hex)",
    desc_1d: "Identidad almacenada en <span class=\"val-cyan\">EncryptedSharedPreferences</span>.",
    section_2: "2. Conexion al Relevo",
    desc_2a: "El relevo responde: <span class=\"val-cyan\">{type: \"peers\", list: [...]}</span>",
    desc_2b: "El relevo difunde: <span class=\"val-cyan\">{type: \"peer_online\", nodeId: A}</span>",
    section_3: "3. Descubrimiento de Contactos",
    desc_3a: "El codigo QR contiene: <span class=\"val-cyan\">Nombre|ClavePublica</span>",
    desc_3b: "El escaner agrega el contacto localmente y envia <span class=\"key\">contact_exchange</span> via relevo.",
    desc_3c: "Ambos lados llaman a <span class=\"val-cyan\">checkContactOnline()</span> para disparar WebRTC.",
    section_4: "4. Negociacion WebRTC",
    desc_4a: "El peer con el <span class=\"key\">nodeId menor</span> crea la Offer.",
    desc_4b: "Si ambos nodeId son mayores que el del peer, esperan a que el peer inicie.",
    section_5: "5. Cifrado de Mensajes",
    desc_5a: "Cifrado hibrido: <span class=\"key\">RSA + AES-256-GCM</span>",
    desc_5b: "1. Generar <span class=\"val\">clave AES</span> aleatoria de 256 bits",
    desc_5c: "2. Cifrar mensaje con <span class=\"val\">AES-256-GCM</span> (nonce de 12 bytes)",
    desc_5d: "3. Cifrar clave AES con <span class=\"val\">RSA-OAEP</span> (clave publica del destino)",
    desc_5e: "4. Formato: <span class=\"val-cyan\">base64(aes_key).base64(iv).base64(ciphertext)</span>",
    desc_5f: "Enviado via DataChannel:",
    desc_5g: "Respuesta ACK:",
    section_6: "6. Cola de Mensajes",
    desc_6a: "Si WebRTC aun no esta conectado, los mensajes se encolan con estado <span class=\"key\">SENDING</span>.",
    desc_6b: "Cuando WebRTC se conecta, <span class=\"val-cyan\">retryQueuedMessages()</span> los reenvia.",
    section_7: "7. Intercambio de Contacto (alternativo)",
    desc_7a: "Si un mensaje descifrado comienza con <span class=\"val-cyan\">[CONTACT_EXCHANGE]</span>,",
    desc_7b: "se procesa como intercambio de contacto incluso si el relevo no estaba disponible.",
    releases_title: "Lanzamientos",
    releases_empty: "> No hay lanzamientos publicados. Vuelve pronto.",
    releases_ls: "ls releases/",
    sysinfo_title: "Informacion del Sistema",
    sys_app: "Aplicacion",
    sys_dev: "Desarrollador",
    sys_relay: "Relevo de Senalizacion",
    sys_stun: "STUN/TURN",
    sys_enc: "Cifrado",
    sys_transport: "Transporte",
    sys_status: "Estado",
    sys_status_val: "activo",
    header_title: "KeyMessage v1.0.0 - Mensajeria P2P Cifrada",
    prompt_root: "[root@keymessage ~]#",
    relay_box_1: "Relevo: km-signaling (ws://13.140.155.230:3001)",
    relay_box_2: "Solo reenvia mensajes de senalizacion:",
    relay_box_3: "- peer_online / peer_offline (presencia)",
    relay_box_4: "- sdp (ofertas/respuestas)",
    relay_box_5: "- ice (candidatos)",
    relay_box_6: "- contact_exchange",
    relay_box_7: "No almacena mensajes",
    relay_box_8: "No reenvia mensajes de chat",
    footer_proto: "Protocolo v1.0.0",
    footer_tag: "Mensajeria P2P Cifrada",
    download_btn: "[ descargar ]",
    no_releases: "> No hay lanzamientos publicados."
  }
};

i18n.currentLang = 'en';

i18n.detectLanguage = function() {
  var lang = (navigator.language || navigator.userLanguage || 'en').substring(0, 2);
  return (lang === 'es') ? 'es' : 'en';
};

i18n.apply = function(lang) {
  var t = i18n.translations[lang];
  if (!t) return;
  i18n.currentLang = lang;

  document.documentElement.lang = (lang === 'es') ? 'es' : 'en';

  var els = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < els.length; i++) {
    var key = els[i].getAttribute('data-i18n');
    if (t[key] !== undefined) {
      els[i].innerHTML = t[key];
    }
  }

  var btns = document.querySelectorAll('.lang-btn');
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.remove('active');
  }
  var activeBtn = document.querySelector('.lang-btn[data-lang="' + lang + '"]');
  if (activeBtn) activeBtn.classList.add('active');

  var event = new CustomEvent('languageChanged', { detail: { lang: lang } });
  document.dispatchEvent(event);
};

i18n.toggle = function(lang) {
  i18n.apply(lang);
};

i18n.init = function() {
  var detected = i18n.detectLanguage();
  i18n.apply(detected);

  var btns = document.querySelectorAll('.lang-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener('click', function() {
      var lang = this.getAttribute('data-lang');
      i18n.toggle(lang);
    });
  }
};

(function() {
  var RELEASES_DIR = 'releases/';
  var MANIFEST_URL = RELEASES_DIR + 'manifest.json';

  function loadReleases() {
    var container = document.getElementById('releases-container');
    if (!container) return;

    fetch(MANIFEST_URL)
      .then(function(r) {
        if (!r.ok) throw new Error('No manifest');
        return r.json();
      })
      .then(function(manifest) {
        if (!manifest.releases || manifest.releases.length === 0) {
          container.innerHTML = '<div class="empty-state" data-i18n="no_releases">> No releases published yet.</div>';
          return;
        }
        var html = '';
        manifest.releases.forEach(function(rel) {
          html += '<div class="release-card">';
          html += '  <div class="release-header">';
          html += '    <span class="release-version">' + escapeHtml(rel.version) + '</span>';
          html += '    <span class="release-date">' + escapeHtml(rel.date) + '</span>';
          html += '  </div>';
          if (rel.notes) {
            html += '  <div class="release-notes">' + escapeHtml(rel.notes) + '</div>';
          }
          if (rel.file) {
            html += '  <a class="download-btn" data-i18n="download_btn" href="' + RELEASES_DIR + escapeHtml(rel.file) + '">[ download ]</a>';
          }
          html += '</div>';
        });
        container.innerHTML = html;

        if (i18n && i18n.currentLang) {
          var els = container.querySelectorAll('[data-i18n]');
          var t = i18n.translations[i18n.currentLang];
          for (var i = 0; i < els.length; i++) {
            var key = els[i].getAttribute('data-i18n');
            if (t && t[key] !== undefined) {
              els[i].innerHTML = t[key];
            }
          }
        }

        document.addEventListener('languageChanged', function(e) {
          var els = container.querySelectorAll('[data-i18n]');
          var t = i18n.translations[e.detail.lang];
          for (var i = 0; i < els.length; i++) {
            var key = els[i].getAttribute('data-i18n');
            if (t && t[key] !== undefined) {
              els[i].innerHTML = t[key];
            }
          }
        });
      })
      .catch(function() {
        container.innerHTML = '<div class="empty-state" data-i18n="no_releases">> No releases published yet.</div>';
      });
  }

  function escapeHtml(s) {
    if (!s) return '';
    var d = document.createElement('div');
    d.appendChild(document.createTextNode(s));
    return d.innerHTML;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      i18n.init();
      loadReleases();
    });
  } else {
    i18n.init();
    loadReleases();
  }
})();
