/* Church 13:8 website chatbot widget.
 * Self-contained: injects its own styles + DOM, talks to the Cloudflare Worker
 * (window.CHURCH138_CHAT.endpoint). Stays completely inactive until an endpoint
 * is configured, so it's safe to ship before the Worker is deployed. */
(function () {
  'use strict';

  var CFG = window.CHURCH138_CHAT || {};
  var ENDPOINT = (CFG.endpoint || '').trim();
  if (!ENDPOINT) return; // not configured yet — do nothing

  var TITLE = CFG.title || 'Philip';
  var GREETING = CFG.greeting || "Hi, I'm Philip — your Church 13:8 helper. I can tell you about who we are, what we believe, our gatherings, and how to connect — and point you to your next step. What would you like to know?";
  var SMS = CFG.smsHref || '';
  var CONNECT = CFG.connectHref || '/connect/';
  var CONTEXT = CFG.context || ''; // live site info (pages + gatherings) from the build
  var KB = '', kbTried = false;    // published page text + blog, fetched on first open
  var KB_URL = CFG.knowledgeUrl || '/chatbot-knowledge.txt';

  // Human verification (Cloudflare Turnstile). Off unless a sitekey is configured.
  // A visitor solves one challenge (usually invisible); the Worker returns a signed
  // "pass" we reuse for the rest of the visit, so it's one check per visitor.
  var SITEKEY = (CFG.turnstileSitekey || '').trim();
  var humanPass = '';
  try { humanPass = sessionStorage.getItem('c138chat_pass') || ''; } catch (e) {}
  var tsWidgetId = null, tsContainer = null, tsResolve = null;

  function loadKB() {
    if (kbTried) return;
    kbTried = true;
    try {
      fetch(KB_URL, { credentials: 'omit' })
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) { if (t && t.length < 60000) KB = t; })
        .catch(function () {});
    } catch (e) {}
  }

  var NAVY = '#1b4c81', GOLD = '#d7b448', CREAM = '#faf8ec';
  var messages = [];      // real turns sent to the API: {role, content}
  var busy = false, greeted = false, panel, listEl, inputEl, launcher;

  // Remember the conversation across page navigations within a visit.
  // sessionStorage is per-tab and clears when the tab closes, so the history
  // follows the visitor from page to page but never persists long-term.
  var STORE_KEY = 'c138chat_v1';
  var wasOpen = false;

  function persist() {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({
        messages: messages.slice(-40),
        greeted: greeted,
        open: panel ? panel.classList.contains('open') : wasOpen
      }));
    } catch (e) {}
  }

  function restore() {
    try {
      var raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return;
      var s = JSON.parse(raw);
      if (s && Array.isArray(s.messages)) {
        messages = s.messages.filter(function (m) {
          return m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string';
        });
      }
      greeted = !!(s && s.greeted);
      wasOpen = !!(s && s.open);
    } catch (e) {}
  }

  // A stable id for this visit's conversation, so the Worker can group turns
  // into one conversation (for the owner's transcript email). Created lazily.
  function convoId() {
    try {
      var id = sessionStorage.getItem('c138chat_cid');
      if (!id) {
        id = 'c138-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
        sessionStorage.setItem('c138chat_cid', id);
      }
      return id;
    } catch (e) { return 'c138-' + Date.now().toString(36); }
  }

  // Clear the transcript area and replay the remembered conversation.
  function renderAll() {
    if (!listEl) return;
    listEl.innerHTML = '';
    if (greeted) row('bot', esc(GREETING));
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      if (m.role === 'user') row('me', esc(m.content));
      else row('bot', fmt(m.content));
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Turn an already-escaped string into safe HTML: **bold**, and markdown links
  // [label](href) — but only for trusted hrefs (site-relative paths, our own
  // domains, or sms:/tel:/mailto:). Anything else is left as plain text.
  function fmt(reply) {
    var s = esc(reply);
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]\n]+)\]\(([^)\s]+)\)/g, function (whole, label, href) {
      var safe =
        /^\/[A-Za-z0-9\-._~\/#?=&;%]*$/.test(href) ||
        /^(sms:|tel:|mailto:)[^\s]+$/.test(href) ||
        /^https:\/\/(www\.)?(church138\.com|arisedothan\.com)(\/[^\s]*)?$/.test(href);
      if (!safe) return whole;
      var ext = href.charAt(0) !== '/';
      return '<a class="c138chat-link" href="' + href + '"' +
        (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + label + '</a>';
    });
    return s;
  }

  function styles() {
    var css =
      '.c138chat-launch{position:fixed;right:20px;bottom:20px;z-index:2147483000;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:' + NAVY + ';color:' + CREAM + ';box-shadow:0 10px 30px rgba(15,44,74,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s ease}' +
      '.c138chat-launch:hover{transform:translateY(-2px)}' +
      '.c138chat-launch svg{width:28px;height:28px}' +
      '.c138chat-launch .c138chat-ring{position:absolute;inset:-3px;border-radius:50%;border:2px solid ' + GOLD + ';opacity:.6}' +
      '.c138chat-panel{position:fixed;right:20px;bottom:92px;z-index:2147483000;width:370px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 120px);background:#fff;border-radius:18px;overflow:hidden;display:none;flex-direction:column;box-shadow:0 24px 60px rgba(15,44,74,.3);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}' +
      '.c138chat-panel.open{display:flex}' +
      '.c138chat-head{background:' + NAVY + ';color:' + CREAM + ';padding:14px 16px;display:flex;align-items:center;gap:10px}' +
      '.c138chat-badge{width:34px;height:34px;border-radius:50%;border:1.5px solid ' + GOLD + ';display:flex;align-items:center;justify-content:center;font-weight:700;font-size:13px;flex:0 0 auto}' +
      '.c138chat-head h3{margin:0;font-size:15px;font-weight:600;line-height:1.2;flex:1;color:' + CREAM + '}' +
      '.c138chat-head p{margin:1px 0 0;font-size:11.5px;opacity:.7;color:' + CREAM + '}' +
      '.c138chat-x{background:transparent;border:0;color:' + CREAM + ';cursor:pointer;opacity:.8;padding:4px;line-height:0}.c138chat-x:hover{opacity:1}' +
      '.c138chat-list{flex:1;overflow-y:auto;padding:16px;background:#f7f4ee;display:flex;flex-direction:column;gap:10px}' +
      '.c138chat-row{display:flex}.c138chat-row.me{justify-content:flex-end}' +
      '.c138chat-bub{max-width:82%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}' +
      '.c138chat-row.bot .c138chat-bub{background:#fff;color:#1b2a3a;border:1px solid #e7e1d6;border-bottom-left-radius:4px}' +
      '.c138chat-bub a.c138chat-link{color:' + NAVY + ';font-weight:600;text-decoration:underline;text-underline-offset:2px}' +
      '.c138chat-bub a.c138chat-link:hover{color:#b8912e}' +
      '.c138chat-row.me .c138chat-bub a.c138chat-link{color:' + GOLD + '}' +
      '.c138chat-row.me .c138chat-bub{background:' + NAVY + ';color:' + CREAM + ';border-bottom-right-radius:4px}' +
      '.c138chat-typing{display:inline-flex;gap:4px;padding:12px 14px}.c138chat-typing span{width:7px;height:7px;border-radius:50%;background:#b9b1a2;animation:c138blink 1.2s infinite}.c138chat-typing span:nth-child(2){animation-delay:.2s}.c138chat-typing span:nth-child(3){animation-delay:.4s}' +
      '@keyframes c138blink{0%,80%,100%{opacity:.3}40%{opacity:1}}' +
      '.c138chat-foot{border-top:1px solid #e7e1d6;background:#fff;padding:10px}' +
      '.c138chat-handoff{display:block;text-align:center;font-size:12px;color:' + NAVY + ';margin:0 0 8px;text-decoration:none}.c138chat-handoff:hover{text-decoration:underline}' +
      '.c138chat-inrow{display:flex;gap:8px;align-items:flex-end}' +
      /* font-size MUST stay >=16px: iOS auto-zooms the whole page when a focused
         input is smaller, which made the chat panel appear to enlarge/shift and
         never return. 16px keeps the keyboard from triggering that zoom. */
      '.c138chat-in{flex:1;resize:none;border:1px solid #d9d2c6;border-radius:12px;padding:9px 11px;font:inherit;font-size:16px;max-height:96px;outline:none}.c138chat-in:focus{border-color:' + GOLD + '}' +
      '.c138chat-send{flex:0 0 auto;width:40px;height:40px;border-radius:12px;border:0;cursor:pointer;background:' + GOLD + ';color:' + NAVY + ';display:flex;align-items:center;justify-content:center}.c138chat-send:disabled{opacity:.5;cursor:default}' +
      '.c138chat-dis{font-size:10.5px;color:#8a8275;text-align:center;margin:8px 2px 0}' +
      '.c138chat-ts{display:flex;justify-content:center;margin:0 0 8px}.c138chat-ts:empty{margin:0}' +
      '@media (max-width:480px){.c138chat-panel{right:8px;left:8px;width:auto;bottom:84px;height:calc(100vh - 100px)}}';
    var el = document.createElement('style');
    el.textContent = css;
    document.head.appendChild(el);
  }

  function row(role, html) {
    var r = document.createElement('div');
    r.className = 'c138chat-row ' + (role === 'me' ? 'me' : 'bot');
    r.innerHTML = '<div class="c138chat-bub">' + html + '</div>';
    listEl.appendChild(r);
    listEl.scrollTop = listEl.scrollHeight;
    return r;
  }

  function typing(on) {
    var existing = listEl.querySelector('.c138chat-typerow');
    if (on) {
      if (existing) return;
      var r = document.createElement('div');
      r.className = 'c138chat-row bot c138chat-typerow';
      r.innerHTML = '<div class="c138chat-bub"><span class="c138chat-typing"><span></span><span></span><span></span></span></div>';
      listEl.appendChild(r);
      listEl.scrollTop = listEl.scrollHeight;
    } else if (existing) {
      existing.remove();
    }
  }

  // Wait for the Turnstile script, then resolve a token (or '' if it can't load —
  // the Worker then decides). Invisible unless Cloudflare needs a real challenge.
  function tsReady(cb) {
    if (window.turnstile && window.turnstile.render) return cb();
    var tries = 0;
    var iv = setInterval(function () {
      if (window.turnstile && window.turnstile.render) { clearInterval(iv); cb(); }
      else if (++tries > 70) { clearInterval(iv); cb(); } // ~8.4s — give up, let the worker rule
    }, 120);
  }

  function getToken() {
    return new Promise(function (resolve) {
      if (!SITEKEY) { resolve(''); return; }
      tsReady(function () {
        if (!(window.turnstile && window.turnstile.render)) { resolve(''); return; }
        tsResolve = resolve;
        try {
          if (tsWidgetId === null) {
            tsWidgetId = window.turnstile.render(tsContainer, {
              sitekey: SITEKEY,
              appearance: 'interaction-only', // invisible unless a challenge is required
              callback: function (t) { var r = tsResolve; tsResolve = null; if (r) r(t); },
              'error-callback': function () { var r = tsResolve; tsResolve = null; if (r) r(''); },
              'expired-callback': function () { try { window.turnstile.reset(tsWidgetId); } catch (e) {} }
            });
          } else {
            window.turnstile.reset(tsWidgetId);
          }
        } catch (e) { var r2 = tsResolve; tsResolve = null; if (r2) r2(''); }
      });
    });
  }

  function postMessage(retry) {
    var pre = (SITEKEY && !humanPass) ? getToken() : Promise.resolve(null);
    pre.then(function (token) {
      var body = {
        messages: messages,
        context: CONTEXT + (KB ? '\n\n' + KB : ''),
        conversationId: convoId(),
        page: location.pathname
      };
      if (humanPass) body.pass = humanPass;
      else if (token) body.turnstileToken = token;
      return fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
      });
    }).then(function (r) {
      return r.json().then(function (d) { return d || {}; });
    }).then(function (data) {
      // Store the pass so the rest of the visit skips re-verifying.
      if (data.pass) { humanPass = data.pass; try { sessionStorage.setItem('c138chat_pass', humanPass); } catch (e) {} }
      if (data.error === 'human_check') {
        humanPass = ''; try { sessionStorage.removeItem('c138chat_pass'); } catch (e) {}
        if (!retry) { postMessage(true); return; }   // one automatic retry with a fresh token
        typing(false);
        row('bot', esc("I couldn't verify the quick human check. Please try sending again, or text Pastor Brian at (334) 216-1587."));
        busy = false; persist(); return;
      }
      typing(false);
      var reply = data.reply ? data.reply :
        "Sorry — I couldn't answer that. Please text Pastor Brian at (334) 216-1587.";
      row('bot', fmt(reply));
      messages.push({ role: 'assistant', content: reply });
      persist(); busy = false;
    }).catch(function () {
      typing(false);
      row('bot', esc("Sorry — I'm having trouble connecting. Please text Pastor Brian at (334) 216-1587."));
      busy = false;
    });
  }

  function send() {
    var text = (inputEl.value || '').trim();
    if (!text || busy) return;
    inputEl.value = '';
    inputEl.style.height = 'auto';
    row('me', esc(text));
    messages.push({ role: 'user', content: text });
    persist();
    busy = true;
    typing(true);
    postMessage(false);
  }

  // On phones the on-screen keyboard shrinks the *visual* viewport but leaves
  // 100vh unchanged, so a panel sized with vh appears to grow/jump when the
  // input is focused. Pin the open panel to the visual viewport instead, so it
  // always fits snugly above the keyboard. Cleared on desktop / when closed so
  // the CSS rules take over again.
  function clearVV() { if (panel) { panel.style.top = ''; panel.style.bottom = ''; panel.style.height = ''; } }
  function syncVV() {
    if (!panel) return;
    var vv = window.visualViewport;
    var mobile = window.innerWidth <= 480;
    if (!vv || !mobile || !panel.classList.contains('open')) { clearVV(); return; }
    // Keyboard up ≈ visual viewport noticeably shorter than the layout viewport.
    var keyboardUp = (window.innerHeight - vv.height) > 120;
    if (!keyboardUp) { clearVV(); return; }
    var topGap = 12, botGap = 8;
    panel.style.top = (vv.offsetTop + topGap) + 'px';
    panel.style.bottom = 'auto';
    panel.style.height = Math.max(220, vv.height - topGap - botGap) + 'px';
  }

  function open() {
    loadKB();
    panel.classList.add('open');
    launcher.setAttribute('aria-expanded', 'true');
    greeted = true;
    renderAll();            // replay greeting + any remembered conversation
    persist();
    setTimeout(function () { inputEl.focus(); }, 50);
    setTimeout(syncVV, 350);
  }
  function close() {
    panel.classList.remove('open');
    launcher.setAttribute('aria-expanded', 'false');
    clearVV();
    persist();
    launcher.focus();
  }

  function build() {
    styles();
    restore();   // pull any in-progress conversation from this visit

    launcher = document.createElement('button');
    launcher.className = 'c138chat-launch';
    launcher.setAttribute('aria-label', 'Chat with Philip');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.innerHTML = '<span class="c138chat-ring"></span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 9h10v2H7V9zm7 5H7v-2h7v2z"/></svg>';

    panel = document.createElement('div');
    panel.className = 'c138chat-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', TITLE);
    panel.innerHTML =
      '<div class="c138chat-head"><div class="c138chat-badge">13:8</div>' +
      '<div style="flex:1"><h3>' + esc(TITLE) + '</h3><p>I’ll point you to the right next step.</p></div>' +
      '<button class="c138chat-x" aria-label="Close chat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>' +
      '<div class="c138chat-list" aria-live="polite"></div>' +
      '<div class="c138chat-foot">' +
      (SMS ? '<a class="c138chat-handoff" href="' + esc(SMS) + '">Prefer a real person? Text Pastor Brian →</a>' : '') +
      '<div class="c138chat-ts"></div>' +
      '<div class="c138chat-inrow"><textarea class="c138chat-in" rows="1" placeholder="Ask Philip a question…" aria-label="Type your question"></textarea>' +
      '<button class="c138chat-send" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg></button></div>' +
      '<p class="c138chat-dis">Philip is an AI assistant for Church 13:8. For anything personal, please text Pastor Brian.</p></div>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    listEl = panel.querySelector('.c138chat-list');
    inputEl = panel.querySelector('.c138chat-in');
    tsContainer = panel.querySelector('.c138chat-ts');

    launcher.addEventListener('click', function () {
      panel.classList.contains('open') ? close() : open();
    });
    panel.querySelector('.c138chat-x').addEventListener('click', close);
    panel.querySelector('.c138chat-send').addEventListener('click', send);
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
    });
    inputEl.addEventListener('input', function () {
      inputEl.style.height = 'auto';
      inputEl.style.height = Math.min(inputEl.scrollHeight, 96) + 'px';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) close();
    });
    // Keep the panel pinned above the keyboard on phones.
    inputEl.addEventListener('focus', function () { setTimeout(syncVV, 300); });
    inputEl.addEventListener('blur', function () { setTimeout(syncVV, 150); });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', syncVV);
      window.visualViewport.addEventListener('scroll', syncVV);
    }
    window.addEventListener('orientationchange', function () { setTimeout(syncVV, 300); });
    window.addEventListener('pagehide', persist);

    // If the chat was open when the visitor left the previous page, reopen it
    // here so the conversation carries over seamlessly.
    if (wasOpen) open();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
