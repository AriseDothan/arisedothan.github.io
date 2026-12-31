/* Church 13:8 — in-app language engine (English default, Spanish on toggle).
   -----------------------------------------------------------------------
   Goal: let a bilingual congregation flip the WHOLE app to Spanish with one
   tap, remember the choice, work offline, and translate the interactive
   tools' content as it renders — WITHOUT re-keying every page. The English
   templates stay the source of truth; a dictionary (/i18n-es.js) maps the
   visible English strings to warm, "tú"-voice Spanish.

   How it works:
   - Translation units are "leaf" elements (text + only inline formatting like
     <strong>/<em>/<a>), translated by their innerHTML; block containers are
     recursed into. Attributes (placeholder, aria-label, title, alt, button
     value) are translated too. Keys are the normalized, entity-decoded English.
   - A MutationObserver re-translates content the SPAs inject after load.
   - Dynamic/interpolated strings (names, counts, dates) are handled by a small
     set of regex rules in the dictionary; anything unmatched simply stays in
     English, so nothing ever breaks.
   - Switching language just stores the choice and reloads (clean, no un-translate).

   Debug: window.C138I18N.extract() dumps every unique unit found on the page
   (used to build the dictionary with exact keys). */
(function () {
  var LANG_KEY = 'c138_lang';
  // Load the dictionary with the SAME cache-bust query this engine was loaded
  // with (…/i18n.js?v=CB), so a new build always picks up the fresh dictionary.
  var ME = document.currentScript;
  var CB = '';
  try { var q = (ME && ME.src || '').split('?')[1]; if (q) CB = '?' + q; } catch (e) {}
  var DICT_URL = '/i18n-es.js' + CB;

  function getLang() { try { return localStorage.getItem(LANG_KEY) === 'es' ? 'es' : 'en'; } catch (e) { return 'en'; } }
  function setLang(l) { try { localStorage.setItem(LANG_KEY, l === 'es' ? 'es' : 'en'); } catch (e) {} }

  // --- string helpers -------------------------------------------------------
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  // Key used for lookup: normalized + ampersand entity decoded, so the
  // dictionary can be authored with literal "&", "—", "’", "·", etc.
  function keyOf(s) { return norm(s).replace(/&amp;/g, '&'); }

  // Inline formatting tags — an element whose only element-children are these is
  // a single translatable unit (its innerHTML is one phrase).
  var INLINE = { A:1, ABBR:1, B:1, BDI:1, BDO:1, BR:1, CITE:1, DATA:1, DFN:1, EM:1, I:1, KBD:1, MARK:1, Q:1, S:1, SMALL:1, SPAN:1, STRONG:1, SUB:1, SUP:1, TIME:1, U:1, VAR:1, WBR:1 };
  // Never descend into / translate these.
  var SKIP = { SCRIPT:1, STYLE:1, NOSCRIPT:1, TEMPLATE:1, SVG:1, PRE:1, CODE:1, TEXTAREA:1, OPTION:1, SELECT:1 };
  // Structural containers are never a single unit — always recurse so lists,
  // menus, grids, the tab bar, etc. translate item-by-item (robust to one
  // dynamic item changing, e.g. "Sign in" → "Open app").
  var FORCE_BLOCK = { NAV:1, UL:1, OL:1, LI:1, DL:1, DT:1, DD:1, HEADER:1, FOOTER:1, SECTION:1, ARTICLE:1, ASIDE:1, MAIN:1, FORM:1, FIELDSET:1, TABLE:1, THEAD:1, TBODY:1, TR:1, TD:1, TH:1, FIGURE:1, DETAILS:1, PICTURE:1 };

  var PROCESSED = (typeof WeakSet !== 'undefined') ? new WeakSet() : { has: function(){return false;}, add: function(){} };
  var DICT = null, RULES = [], WORDS = null, WORDS_RE = null;

  function isLeaf(el) {
    if (FORCE_BLOCK[el.tagName]) return false;
    // Blog listing containers are <div>s full of <a> cards/chips (all "inline"),
    // so they'd be keyed as one giant blob. Force-recurse them so each card's
    // title/excerpt and each chip translate on their own.
    if (el.classList && (el.classList.contains('blog-grid') || el.classList.contains('blog-cats'))) return false;
    // Blog-post meta row = <time>date</time> <span>· Pastor Brian</span>. As one
    // leaf the date never matches the date r-rules, so recurse to translate the
    // <time> on its own (the author span is a name and passes through).
    if (el.classList && el.classList.contains('blog-meta-top')) return false;
    // Blog-post bottom nav = two buttons (← All posts / Text Pastor Brian).
    // Recurse so each button translates on its own.
    if (el.classList && el.classList.contains('blog-nav-bottom')) return false;
    // App-view header menu = a <div> of <a> links (all "inline"), so it'd be keyed
    // as one blob. Recurse so each link translates on its own (reusing the single
    // nav-label keys: Abide, Baptism, Gatherings, …).
    if (el.classList && el.classList.contains('nav__app')) return false;
    // First-run welcome: the label+description row and the "Already have an
    // account? Sign in" line each hold two inline strings, so recurse to key
    // each on its own rather than as one glued composite.
    if (el.classList && (el.classList.contains('ah-welcome__txt') || el.classList.contains('ah-welcome__signin'))) return false;
    // Orientation quiz feedback = "<b>Correct.</b> <explanation>" injected on
    // answer. All-inline, so it'd be keyed as one composite per Correct/Not-quite
    // variant. Recurse so the <b> label and the explanation each translate alone.
    if (el.classList && el.classList.contains('orient-explain')) return false;
    // Explore launcher: each tool is <a><span icon><span txt><strong>Name</strong>
    // <span>gloss</span></span></a>. Recurse the anchor and the text wrapper so
    // the name reuses its nav key and the gloss translates on its own.
    if (el.classList && (el.classList.contains('ah-explore__lnk') || el.classList.contains('ah-explore__tx'))) return false;
    // Grow page "explore more" list uses the same split name/gloss rows.
    if (el.classList && (el.classList.contains('mexpl__lnk') || el.classList.contains('mexpl__tx'))) return false;
    // Public-site footer bottom row (© line, tagline, "Foursquare church plant")
    // and its copyright span. Recurse both so the year sits in its own passthrough
    // span and each phrase keys alone — no year baked into a dict key, and robust
    // if the tagline or name changes.
    if (el.classList && (el.classList.contains('footer__bottom') || el.classList.contains('footer__copyr'))) return false;
    // Home page DMC card CTA: a lone <a> in a .dmc-cta wrapper. All-inline, so it
    // would be keyed as the whole anchor's markup; recurse so the link's own text
    // translates on its own.
    if (el.classList && el.classList.contains('dmc-cta')) return false;
    // If it wraps an icon/media, recurse so the key is the text alone (no SVG
    // markup) — keeps icon+label rows translatable by their words.
    if (el.querySelector && el.querySelector('svg,img,picture,video,canvas,iframe')) return false;
    var ch = el.children;
    for (var i = 0; i < ch.length; i++) { if (!INLINE[ch[i].tagName]) return false; }
    return true;
  }
  function hasProcessedAncestor(el) { var p = el.parentElement; while (p) { if (PROCESSED.has(p)) return true; p = p.parentElement; } return false; }

  // Look a string up: exact dictionary first, then regex rules. null = no translation.
  function lookup(k) {
    if (!k) return null;
    if (DICT && Object.prototype.hasOwnProperty.call(DICT, k)) return DICT[k];
    for (var i = 0; i < RULES.length; i++) {
      var re = RULES[i][0]; re.lastIndex = 0;
      if (re.test(k)) { re.lastIndex = 0; return k.replace(re, RULES[i][1]); }
    }
    // Word map (weekday/month names, etc.) — applied ONLY when the whole string
    // is "date-like" (nothing but those words + punctuation/digits), so prose is
    // never half-translated.
    if (WORDS_RE) {
      WORDS_RE.lastIndex = 0;
      if (WORDS_RE.test(k)) {
        var rest = k.replace(WORDS_RE, ' ').replace(/[^A-Za-z]+/g, '');
        if (!rest) { WORDS_RE.lastIndex = 0; return k.replace(WORDS_RE, function (m) { return WORDS[m] || m; }); }
      }
    }
    return null;
  }

  function translateAttrs(el) {
    var attrs = ['placeholder', 'aria-label', 'title', 'alt'];
    for (var i = 0; i < attrs.length; i++) {
      var a = attrs[i];
      if (el.hasAttribute && el.hasAttribute(a)) {
        var v = keyOf(el.getAttribute(a)); var es = lookup(v);
        if (es != null && es !== v) el.setAttribute(a, es);
      }
    }
    if (el.tagName === 'INPUT') {
      var ty = (el.getAttribute('type') || '').toLowerCase();
      if (ty === 'button' || ty === 'submit' || ty === 'reset') {
        var vv = keyOf(el.value); var e2 = lookup(vv); if (e2 != null && e2 !== vv) el.value = e2;
      }
    }
  }

  function walk(el) {
    if (!el || el.nodeType !== 1) return;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG') return;
    if (PROCESSED.has(el)) return;
    translateAttrs(el);        // attributes (placeholder/aria-label/…) even on
    if (tag === 'SELECT') {    // translate option DISPLAY text only, never values
      var opts = el.options || el.getElementsByTagName('option');
      for (var oi = 0; oi < opts.length; oi++) {
        var op = opts[oi];
        // only when the submitted value is decoupled from the display text,
        // so a form's mapped value (e.g. a webhook option) is never changed
        if (!op.hasAttribute('value')) continue;
        var ov = op.getAttribute('value');
        var otk = keyOf(op.textContent);
        if (ov === '' || ov === otk) continue;
        if (otk) { var oes = lookup(otk); if (oes != null && oes !== otk) op.textContent = oes; }
      }
      PROCESSED.add(el);
      return;
    }
    if (SKIP[tag]) return;     // content-skipped controls like <textarea>
    if (isLeaf(el)) {
      var k = keyOf(el.innerHTML);
      if (k) { var es = lookup(k); if (es != null && es !== k) el.innerHTML = es; }
      PROCESSED.add(el);
      return;
    }
    // Block container: translate its own direct text nodes, then recurse.
    var n = el.firstChild;
    while (n) {
      var next = n.nextSibling;
      if (n.nodeType === 3) {
        var raw = n.nodeValue; var t = keyOf(raw);
        if (t) { var e3 = lookup(t); if (e3 != null && e3 !== t) {
          // keep original leading/trailing whitespace around the translated core
          var lead = (raw.match(/^\s*/) || [''])[0], tail = (raw.match(/\s*$/) || [''])[0];
          n.nodeValue = lead + e3 + tail;
        } }
      }
      n = next;
    }
    var ch = el.children;
    for (var i = 0; i < ch.length; i++) walk(ch[i]);
  }

  function translateAll() { if (document.body) walk(document.body); }

  var OBS = null;
  function observe() {
    if (OBS || typeof MutationObserver === 'undefined' || !document.body) return;
    OBS = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'childList') {
          var sawText = false;
          for (var j = 0; j < m.addedNodes.length; j++) {
            var nd = m.addedNodes[j];
            if (nd.nodeType === 1 && !hasProcessedAncestor(nd)) walk(nd);
            else if (nd.nodeType === 3) sawText = true;
          }
          // JS that replaces an element's content via innerHTML adds TEXT nodes
          // (and the element may already be marked processed) — re-translate the
          // mutated element itself so SPA-injected copy is caught.
          if (m.target && m.target.nodeType === 1) {
            PROCESSED.delete(m.target);
            walk(m.target);
          }
        } else if (m.type === 'characterData') {
          var p = m.target.parentNode;
          if (p && p.nodeType === 1) { PROCESSED.delete(p); walk(p); }
        }
      }
    });
    OBS.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  // --- debug: dump every unique translatable unit on the current page --------
  function extract() {
    var seen = {}, out = [];
    function add(s) { var k = keyOf(s); if (k && !seen[k]) { seen[k] = 1; out.push(k); } }
    function wk(el) {
      if (!el || el.nodeType !== 1) return;
      var tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'SVG') return;
      ['placeholder','aria-label','title','alt'].forEach(function (a) { if (el.hasAttribute && el.hasAttribute(a)) add(el.getAttribute(a)); });
      if (tag === 'INPUT') { var ty=(el.getAttribute('type')||'').toLowerCase(); if (ty==='button'||ty==='submit'||ty==='reset') add(el.value); }
      if (SKIP[tag]) return;
      if (isLeaf(el)) { add(el.innerHTML); return; }
      var n = el.firstChild;
      while (n) { if (n.nodeType === 3) add(n.nodeValue); n = n.nextSibling; }
      for (var i = 0; i < el.children.length; i++) wk(el.children[i]);
    }
    if (document.body) wk(document.body);
    return out;
  }

  // --- apply (load dictionary, translate, observe) --------------------------
  var started = false;
  function start() {
    if (started) return; started = true;
    observe();          // catch anything that renders from here on
    translateAll();     // translate what's already here
  }
  function loadDictThen(cb) {
    if (window.C138_ES) { cb(); return; }
    var s = document.createElement('script'); s.src = DICT_URL; s.async = true;
    s.onload = cb; s.onerror = function () { cb(); };
    (document.head || document.documentElement).appendChild(s);
  }
  function applyEs() {
    loadDictThen(function () {
      if (window.C138_ES) {
        DICT = window.C138_ES.d || {};
        (window.C138_ES.r || []).forEach(function (pair) {
          try { RULES.push([new RegExp(pair[0]), pair[1]]); } catch (e) {}
        });
        var w = window.C138_ES.w;
        if (w) {
          WORDS = w; var ks = [];
          for (var kk in w) if (w.hasOwnProperty(kk)) ks.push(kk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
          if (ks.length) { try { WORDS_RE = new RegExp('\\b(' + ks.join('|') + ')\\b', 'g'); } catch (e) {} }
        }
      }
      if (document.body) start();
      else document.addEventListener('DOMContentLoaded', start);
    });
  }

  // --- language toggle button (in the header) -------------------------------
  function wireToggle() {
    var btns = document.querySelectorAll('[data-c138-lang]');
    if (!btns.length) return;
    var lang = getLang();
    Array.prototype.forEach.call(btns, function (b) {
      var lbl = b.querySelector('[data-c138-lang-label]');
      if (lbl) lbl.textContent = (lang === 'es') ? 'English' : 'Español';
      b.setAttribute('aria-label', (lang === 'es') ? 'Switch to English' : 'Cambiar a Español');
      b.addEventListener('click', function () {
        setLang(lang === 'es' ? 'en' : 'es');
        location.reload();
      });
    });
  }

  // public handle (debug + programmatic)
  window.C138I18N = { extract: extract, lang: getLang, set: function (l) { setLang(l); location.reload(); }, translate: translateAll };

  // Pastor-only pages (/keeper/, /rule/) are English-only by design — never
  // translate them, even if the app language is set to Spanish elsewhere. Without
  // this, the shared header + footer would flip to Spanish while the body stayed
  // English (a half-translated page). Force English and hide the dead toggle.
  function isEnglishOnlyPage() {
    try { return /^\/(keeper|rule)(\/|$)/.test(location.pathname); } catch (e) { return false; }
  }

  function init() {
    if (isEnglishOnlyPage()) {
      document.documentElement.lang = 'en';
      Array.prototype.forEach.call(document.querySelectorAll('[data-c138-lang]'), function (b) { b.style.display = 'none'; });
      return; // no toggle wiring, no translation — stays fully English
    }
    document.documentElement.lang = getLang();
    wireToggle();
    if (getLang() === 'es') applyEs();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
