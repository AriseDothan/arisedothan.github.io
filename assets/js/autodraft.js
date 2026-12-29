/* Church 13:8 — AutoDraft: a global "save as you type" safety net.
   -------------------------------------------------------------------
   Every ordinary text box in the app writes what you type to this device
   on each keystroke, and restores it when you come back to that box — so
   nothing is lost if the app reloads, is backgrounded, or a step re-renders
   before you tap Continue/Save. It never overwrites text already in a box,
   and it never stores passwords, passcodes, or other sensitive values.

   Scope: a flow that reuses the SAME field for different content (e.g. the
   Lectio prayer box across different passages) sets window.AUTODRAFT_SCOPE to
   a context string so each context keeps its own draft. Containers marked
   [data-nodraft] (e.g. the DMC meeting, which has its own autosave) are left
   alone. Flows may call AutoDraft.clearScope() after a successful final save. */
(function () {
  if (window.__autodraft) return; window.__autodraft = true;

  var PREFIX = 'c138d:';                 // localStorage namespace for drafts
  var TTL = 1000 * 60 * 60 * 24 * 21;    // forget drafts untouched for 21 days
  var SAVE_MS = 150;                     // tiny debounce — effectively per keystroke

  // Never persist credentials or other sensitive single-use values.
  var DENY = /(pass|pwd|pin|code|secret|cvv|cvc|card|ssn|otp|token|credential|security|answer|verif|login)/i;

  function sensitive(el) {
    var t = (el.type || 'text').toLowerCase();
    if (['password', 'hidden', 'file', 'checkbox', 'radio', 'submit', 'button', 'reset', 'range', 'color', 'image'].indexOf(t) >= 0) return true;
    var ac = (el.getAttribute('autocomplete') || '');
    if (/(cc-|current-password|new-password|one-time-code)/i.test(ac)) return true;
    var sig = (el.id || '') + ' ' + (el.name || '') + ' ' + (el.getAttribute('aria-label') || '') + ' ' + (el.placeholder || '');
    return DENY.test(sig);
  }
  function optedOut(el) { return !!(el.closest && el.closest('[data-nodraft]')); }

  function eligible(el) {
    if (!el || (el.tagName !== 'TEXTAREA' && el.tagName !== 'INPUT')) return false;
    if (el.tagName === 'INPUT') {
      var t = (el.type || 'text').toLowerCase();
      if (['text', 'email', 'search', 'tel', 'url', 'number'].indexOf(t) < 0) return false;
    }
    if (el.readOnly || el.disabled) return false;
    if (sensitive(el) || optedOut(el)) return false;
    return true;
  }

  function scope() { return String(window.AUTODRAFT_SCOPE || ''); }

  // A stable-ish key for a field: prefer id/name; otherwise derive one from the
  // placeholder/label + its position among like fields, and stamp it so the
  // same element (and its re-rendered twin) reuses the key.
  function fieldKey(el) {
    var k = el.id || el.getAttribute('name') || el.getAttribute('data-adk');
    if (!k) {
      var sig = (el.placeholder || el.getAttribute('aria-label') || el.tagName).replace(/\s+/g, '_').slice(0, 32);
      var n = 0, all = document.querySelectorAll('[data-adk]');
      [].forEach.call(all, function (o) { if ((o.getAttribute('data-adk') || '').indexOf(sig + '#') === 0) n++; });
      k = sig + '#' + n;
      el.setAttribute('data-adk', k);
    }
    return k;
  }
  function keyOf(el) { return PREFIX + location.pathname + '|' + scope() + '|' + fieldKey(el); }

  function read(k) {
    try {
      var r = JSON.parse(localStorage.getItem(k) || 'null');
      if (!r) return null;
      if (Date.now() - (r.t || 0) > TTL) { localStorage.removeItem(k); return null; }
      return r;
    } catch (e) { return null; }
  }
  function write(k, v) {
    try { if (v === '' || v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  var timers = new WeakMap();
  function save(el) { clearTimeout(timers.get(el)); write(keyOf(el), el.value); }
  function queue(el) {
    var k = keyOf(el);
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(function () { write(k, el.value); }, SAVE_MS));
  }
  function restore(el) {
    if (el.value) return;                 // never clobber text already present
    var r = read(keyOf(el));
    if (r && r.v) {
      el.value = r.v;
      try { el.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    }
  }

  function bind(el) {
    if (!eligible(el) || el.__adbound) return;
    el.__adbound = true;
    restore(el);
    el.addEventListener('input', function () { queue(el); });
    el.addEventListener('change', function () { save(el); });
    el.addEventListener('blur', function () { save(el); });   // save before any re-render
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    [].forEach.call(root.querySelectorAll('textarea,input'), bind);
  }

  function prune() {
    try {
      var now = Date.now();
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0) {
          var r = null; try { r = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {}
          if (!r || now - (r.t || 0) > TTL) localStorage.removeItem(k);
        }
      }
    } catch (e) {}
  }
  function flushAll() {
    [].forEach.call(document.querySelectorAll('textarea,input'), function (el) {
      if (el.__adbound && eligible(el)) save(el);
    });
  }

  // Public hooks for flows that want to clear a draft after a confirmed save.
  window.AutoDraft = {
    clear: function (el) { if (el) write(keyOf(el), ''); },
    clearScope: function (s) {
      try {
        var pre = PREFIX + location.pathname + '|' + (s == null ? scope() : String(s)) + '|';
        for (var i = localStorage.length - 1; i >= 0; i--) {
          var k = localStorage.key(i);
          if (k && k.indexOf(pre) === 0) localStorage.removeItem(k);
        }
      } catch (e) {}
    },
    rescan: function () { scan(document); }
  };

  function start() {
    prune();
    scan(document);
    try {
      var mo = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          [].forEach.call(m.addedNodes, function (n) {
            if (n.nodeType !== 1) return;
            if (n.matches && (n.matches('textarea') || n.matches('input'))) bind(n);
            scan(n);
          });
        });
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (e) {}
    window.addEventListener('pagehide', flushAll);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushAll(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
