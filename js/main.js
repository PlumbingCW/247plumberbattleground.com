(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* mobile drawer (768px breakpoint matches the CSS) */
  var toggle = document.getElementById("mob-toggle");
  var drawer = document.getElementById("mob-drawer");
  var overlay = document.getElementById("mob-overlay");
  var closeBtn = document.getElementById("mob-close");
  function setNav(open) {
    root.classList.toggle("nav-open", open);
    root.style.overflow = open ? "hidden" : "";
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (drawer) drawer.setAttribute("aria-hidden", open ? "false" : "true");
    if (open && closeBtn) closeBtn.focus();
    if (!open && toggle) toggle.focus();
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", function () { setNav(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setNav(false); });
    if (overlay) overlay.addEventListener("click", function () { setNav(false); });
    drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") setNav(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("nav-open")) setNav(false); });
    window.addEventListener("resize", function () { if (window.innerWidth > 768 && root.classList.contains("nav-open")) setNav(false); });
  }

  /* tabs: all panels are in the HTML and readable without JS, JS turns them into a switcher */
  var groups = document.querySelectorAll("[data-tabs]");
  Array.prototype.forEach.call(groups, function (g) {
    var btns = g.querySelectorAll('[role="tab"]');
    var panels = g.querySelectorAll('[role="tabpanel"]');
    function select(i, focus) {
      Array.prototype.forEach.call(btns, function (b, k) {
        var on = k === i;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.setAttribute("tabindex", on ? "0" : "-1");
        if (on && focus) b.focus();
      });
      Array.prototype.forEach.call(panels, function (p, k) {
        if (k === i) p.removeAttribute("hidden"); else p.setAttribute("hidden", "");
      });
    }
    Array.prototype.forEach.call(btns, function (b, i) {
      b.addEventListener("click", function () { select(i, false); });
      b.addEventListener("keydown", function (e) {
        var n = btns.length, k = i;
        if (e.key === "ArrowRight") k = (i + 1) % n;
        else if (e.key === "ArrowLeft") k = (i - 1 + n) % n;
        else if (e.key === "Home") k = 0;
        else if (e.key === "End") k = n - 1;
        else return;
        e.preventDefault();
        select(k, true);
      });
    });
    select(0, false);
  });

  /* FAQ accordion: max-height toggle */
  var items = document.querySelectorAll(".faq-item");
  Array.prototype.forEach.call(items, function (it) {
    var q = it.querySelector(".faq-q");
    var a = it.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var open = it.classList.toggle("open");
      q.setAttribute("aria-expanded", open ? "true" : "false");
      a.style.maxHeight = open ? a.scrollHeight + 40 + "px" : "0px";
    });
  });
})();
