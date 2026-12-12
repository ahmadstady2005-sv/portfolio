/* تبديل الوضع الفاتح/الداكن مع حفظ الاختيار */
(function (NB) {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : mq.matches; }
  function sync() { btn.setAttribute("aria-pressed", String(isDark())); }
  btn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  mq.addEventListener("change", sync);
  sync();
})(window.NB = window.NB || {});
