/* Med-X site: light/dark appearance toggle and non-Apple font fallback. */
(function () {
  'use strict';
  var root = document.documentElement;
  var STORAGE_KEY = 'medx-theme';
  var light = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function currentTheme() {
    return root.getAttribute('data-theme') || (light && light.matches ? 'light' : 'dark');
  }

  function paintTheme() {
    var theme = currentTheme();
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      metas[i].setAttribute('content', theme === 'light' ? '#f5f5f7' : '#000000');
    }
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var j = 0; j < buttons.length; j++) {
      var label = buttons[j].getAttribute(theme === 'light' ? 'data-label-dark' : 'data-label-light');
      if (label) {
        buttons[j].setAttribute('aria-label', label);
        buttons[j].setAttribute('title', label);
      }
    }
  }

  function setUpThemeToggle() {
    var buttons = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        var next = currentTheme() === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
        paintTheme();
      });
    }
    if (light) {
      var onChange = function () { paintTheme(); };
      if (light.addEventListener) light.addEventListener('change', onChange);
      else if (light.addListener) light.addListener(onChange);
    }
    paintTheme();
  }

  function setUpPlatformFonts() {
    var p = (navigator.platform || '').toLowerCase();
    var ua = (navigator.userAgent || '').toLowerCase();
    var isApple = /mac|iphone|ipad|ipod/.test(p) || /macintosh|iphone|ipad|ipod/.test(ua);
    root.setAttribute('data-platform', isApple ? 'apple' : 'other');
    if (!isApple && document.head && !document.getElementById('medx-non-apple-fonts')) {
      var link = document.createElement('link');
      link.id = 'medx-non-apple-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Noto+Sans+SC:wght@400..700&family=Noto+Sans+TC:wght@400..700&display=swap';
      document.head.appendChild(link);
    }
  }

  function ready() {
    setUpPlatformFonts();
    setUpThemeToggle();
    if (location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target && target.tagName === 'DETAILS') target.open = true;
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
