(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    links.addEventListener("click", function () {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  }

  // Highlight the nav link of the section currently in view
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  var byId = {};
  navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          navLinks.forEach(function (a) { a.classList.remove("active"); });
          byId[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(byId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  // News: show the latest few, expand on demand
  var newsBtn = document.getElementById("news-more");
  if (newsBtn) {
    var hidden = document.querySelectorAll(".news li[hidden]");
    newsBtn.addEventListener("click", function () {
      var expanded = newsBtn.getAttribute("aria-expanded") === "true";
      hidden.forEach(function (li) { li.hidden = expanded; });
      newsBtn.setAttribute("aria-expanded", !expanded);
      newsBtn.textContent = expanded ? "Show older news" : "Show less";
    });
  }

  // Publication filters
  var filters = document.querySelectorAll(".filter");
  var pubs = document.querySelectorAll(".pub");
  var groups = document.querySelectorAll(".year-group");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
      pubs.forEach(function (p) { p.hidden = !(f === "all" || p.dataset.type === f); });
      groups.forEach(function (g) {
        g.hidden = !g.querySelector(".pub:not([hidden])");
      });
    });
  });
})();
