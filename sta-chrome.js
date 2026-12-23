/* Scale Through Automation: shared site header and footer (the "chrome")
   Draws the header and footer into these placeholders on any page:
     <div class="sta-root sta-chrome sta-header" data-sta-chrome="header"></div>
     <div class="sta-root sta-chrome sta-grey sta-footer" data-sta-chrome="footer"></div>
   Edit the menu or footer here and every page that loads this file follows. */
(function () {
  if (window.STAChrome) { window.STAChrome.mount(); return; }

  var HEADER = "  <div class=\"sta-header-top\" role=\"banner\">\n  <div class=\"sta-header-bar\">\n\n    \n    <a class=\"sta-logo\" href=\"/\">\n      <img src=\"https://files.leadconnectorhq.com/file/6b2ab2dc907423286dd9e41c/sta-logo.png\" alt=\"Scale Through Automation\" width=\"865\" height=\"204\">\n    </a>\n\n    <nav class=\"sta-nav\" id=\"sta-nav\" aria-label=\"Main menu\">\n      <div class=\"sta-nav-group\">\n        <button class=\"sta-nav-toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"sta-nav-industries\">\n          Industries <span aria-hidden=\"true\">\u25be</span>\n        </button>\n        <div class=\"sta-nav-drop\" id=\"sta-nav-industries\">\n          <a href=\"/industries/professional-services\">Professional Services</a>\n          <a href=\"/industries/high-volume-services\">High-Volume Services</a>\n          <a href=\"/industries/retail-operations\">Retail and Operations</a>\n        </div>\n      </div>\n      <a href=\"/ai-employees\">AI Employees</a>\n      <a href=\"/consulting\">Consulting</a>\n      \n      <a href=\"/blog\">Blog</a>\n      <a href=\"/about\">About</a>\n    </nav>\n\n    <a class=\"sta-btn sta-header-cta\" href=\"/audit\">Start my free audit \u00bb</a>\n\n    <button class=\"sta-menu-btn\" type=\"button\" aria-expanded=\"false\" aria-controls=\"sta-nav\" aria-label=\"Menu\">\n      <svg class=\"sta-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg>\n    </button>\n\n  </div>\n  </div>";

  var FOOTER = "  <div class=\"sta-footer-inner\" role=\"contentinfo\">\n\n    <div class=\"sta-footer-top\">\n      <div class=\"sta-footer-brand\">\n        \n        <img class=\"sta-footer-logo\" src=\"https://files.leadconnectorhq.com/file/6b2ab2dc907423286dd9e41c/sta-logo.png\" alt=\"Scale Through Automation\" width=\"865\" height=\"204\" loading=\"lazy\">\n        <p class=\"sta-text\">We find where your business loses time to manual work, and fix it with AI. Built in plain English, looked after for you.</p>\n      </div>\n\n      <div class=\"sta-footer-cols\">\n        <div>\n          <h2>Industries</h2>\n          <ul>\n            <li><a href=\"/industries/professional-services\">Professional Services</a></li>\n            <li><a href=\"/industries/high-volume-services\">High-Volume Services</a></li>\n            <li><a href=\"/industries/retail-operations\">Retail and Operations</a></li>\n          </ul>\n        </div>\n        <div>\n          <h2>Company</h2>\n          <ul>\n            <li><a href=\"/about\">About</a></li>\n            \n            <li><a href=\"/blog\">Blog</a></li>\n            <li><a href=\"/locations/dallas\">Locations</a></li>\n            <li><a href=\"/get-in-touch\">Contact</a></li>\n          </ul>\n        </div>\n        <div>\n          <h2>Get started</h2>\n          <ul>\n            <li><a href=\"/audit\">Free Business Audit</a></li>\n            <li><a href=\"/book\">Book a call</a></li>\n            \n            <li><a href=\"tel:+18178093820\">(817) 809-3820</a></li>\n            <li><a href=\"mailto:info@scalethroughautomation.io\">info@scalethroughautomation.io</a></li>\n          </ul>\n        </div>\n      </div>\n    </div>\n\n    <p class=\"sta-footer-bottom\">\u00a9 2026 Scale Through Automation \u00b7 <a href=\"/privacy\">Privacy Policy</a> \u00b7 <a href=\"/terms\">Terms of Service</a></p>\n\n  </div>";

  // Marks the menu link for the page you're on (for screen readers)
  function markCurrent(root) {
    var here = location.pathname.replace(/\/+$/, '') || '/';
    root.querySelectorAll('a[href^="/"]').forEach(function (a) {
      if ((a.getAttribute('href').replace(/\/+$/, '') || '/') === here) a.setAttribute('aria-current', 'page');
    });
  }

  function wireHeader() {
    document.querySelectorAll('.sta-chrome.sta-header').forEach(function (header) {
      if (header.dataset.staReady) return;
      header.dataset.staReady = 'true';
      header.classList.add('sta-js');
  
      var group = header.querySelector('.sta-nav-group');
      var toggle = header.querySelector('.sta-nav-toggle');
      var nav = header.querySelector('.sta-nav');
      var menuBtn = header.querySelector('.sta-menu-btn');
  
      function setOpen(box, button, open) {
        box.classList.toggle('sta-open', open);
        button.setAttribute('aria-expanded', String(open));
      }
  
      toggle.addEventListener('click', function () {
        setOpen(group, toggle, !group.classList.contains('sta-open'));
      });
      menuBtn.addEventListener('click', function () {
        setOpen(nav, menuBtn, !nav.classList.contains('sta-open'));
      });
  
      // Keep the header's place in the page, and slim it down once the visitor scrolls
      var top = header.querySelector('.sta-header-top');
      function keepPlace() {
        if (!header.classList.contains('sta-scrolled') && !nav.classList.contains('sta-open')) {
          header.style.minHeight = top.offsetHeight + 'px';
        }
      }
      function onScroll() { header.classList.toggle('sta-scrolled', header.getBoundingClientRect().top < 0); }
      keepPlace();
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', keepPlace);
      window.addEventListener('load', keepPlace);
  
      // Close the dropdown when clicking or tabbing away from it
      document.addEventListener('click', function (e) {
        if (!group.contains(e.target)) setOpen(group, toggle, false);
      });
      group.addEventListener('focusout', function (e) {
        if (e.relatedTarget && !group.contains(e.relatedTarget)) setOpen(group, toggle, false);
      });
  
      // Escape closes whichever menu is open
      header.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (group.classList.contains('sta-open')) { setOpen(group, toggle, false); toggle.focus(); }
        else if (nav.classList.contains('sta-open')) { setOpen(nav, menuBtn, false); menuBtn.focus(); }
      });
  
      // Stop GHL's section wrapper from cutting off the dropdown or covering it
      var box = header.parentElement;
      while (box && box !== document.body && box.querySelectorAll('.sta-root').length === 1) {
        box.style.overflow = 'visible';
        box.style.position = 'relative';
        box.style.zIndex = '999';
        box = box.parentElement;
      }
    });
  }

  function mount() {
    var drewHeader = false;
    document.querySelectorAll('[data-sta-chrome]').forEach(function (box) {
      if (box.dataset.staDrawn) return;
      var part = box.getAttribute('data-sta-chrome');
      if (part !== 'header' && part !== 'footer') return;
      box.innerHTML = part === 'header' ? HEADER : FOOTER;
      box.dataset.staDrawn = 'true';
      box.dataset.staAuto = 'off'; // older pages' fade-in script leaves the header and footer alone
      markCurrent(box);
      if (part === 'header') drewHeader = true;
    });
    if (drewHeader) wireHeader();
  }

  window.STAChrome = { mount: mount };
  mount();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('load', mount);
})();
