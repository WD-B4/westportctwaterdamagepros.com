(function () {
  var btn = document.getElementById("menu-btn");
  var menu = document.getElementById("mobile-menu");
  if (!btn || !menu) { return; }
  var BREAKPOINT = 900;
  function setOpen(open) {
    menu.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () {
    setOpen(!menu.classList.contains("open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target && e.target.tagName === "A") { setOpen(false); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > BREAKPOINT) { setOpen(false); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setOpen(false); }
  });
})();
