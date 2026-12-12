(function () {
  var redirects = { about: "/about", services: "/services", fees: "/fees", contact: "/contact" };
  var h = (location.hash || "").slice(1);
  if ((location.pathname === "/" || /\/index\.html$/.test(location.pathname)) && redirects[h]) { location.replace(redirects[h]); return; }
  function onScroll() { document.body.classList.toggle("scrolled", (window.scrollY || 0) > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  var mb = document.getElementById("menu-btn"), nv = document.getElementById("nav");
  function setMenu(open) { nv.classList.toggle("open", open); mb.setAttribute("aria-expanded", open ? "true" : "false"); }
  if (mb && nv) {
    mb.addEventListener("click", function () { setMenu(!nv.classList.contains("open")); });
    nv.addEventListener("click", function () { setMenu(false); });
  }
  document.querySelectorAll(".marquee").forEach(function (m) {
    m.querySelectorAll(".mtrack").forEach(function (t) {
      var base = t.innerHTML, w = window.innerWidth, guard = 0;
      while (t.scrollWidth < w + 40 && guard++ < 12) t.innerHTML += base;
      var one = t.innerHTML;
      t.innerHTML = one + one;
      var speed = w <= 760 ? 14 : 22;
      t.parentNode.style.setProperty("--dur", Math.round(t.scrollWidth / 2 / speed) + "s");
      var kids = t.children, half = kids.length / 2;
      for (var k = half; k < kids.length; k++) kids[k].setAttribute("aria-hidden", "true");
    });
    m.classList.add("on");
  });
  document.querySelectorAll(".copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var el = document.getElementById(b.dataset.copy);
      var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1500); };
      var fallback = function () {
        var r = document.createRange(); r.selectNodeContents(el);
        var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
        b.textContent = "Selected";
      };
      try { navigator.clipboard.writeText(el.textContent.trim()).then(done, fallback); } catch (e) { fallback(); }
    });
  });
})();
