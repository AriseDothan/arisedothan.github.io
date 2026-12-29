/* Church 13:8 PWA — service-worker registration + install helpers.
 * Loaded site-wide (gated by config.pwa). The /app/ page reads window.ChurchPWA
 * to show the right install UI per platform. */
(function () {
  'use strict';

  // Register the service worker (offline support + Android/desktop installability).
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () { /* no-op */ });
    });
  }

  // Stash the Android/desktop install prompt so a button can trigger it later.
  var deferredPrompt = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    window.dispatchEvent(new CustomEvent('pwa:installable'));
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    window.dispatchEvent(new CustomEvent('pwa:installed'));
  });

  window.ChurchPWA = {
    canInstall: function () { return !!deferredPrompt; },
    isStandalone: function () {
      return window.matchMedia('(display-mode: standalone)').matches ||
             window.navigator.standalone === true;
    },
    isIOS: function () {
      var ua = window.navigator.userAgent;
      return /iphone|ipad|ipod/i.test(ua) && !window.MSStream;
    },
    isAndroid: function () {
      return /android/i.test(window.navigator.userAgent);
    },
    // Returns a Promise resolving to 'accepted' | 'dismissed' | null.
    promptInstall: function () {
      if (!deferredPrompt) return Promise.resolve(null);
      var p = deferredPrompt;
      deferredPrompt = null;
      p.prompt();
      return p.userChoice.then(function (choice) {
        return choice && choice.outcome;
      });
    }
  };
})();
