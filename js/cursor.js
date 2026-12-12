/* مؤشر ماوس مخصص: حلقة تتبع المؤشر بنعومة وتتفاعل مع العناصر */
(function (NB) {
  NB.initCursor = function () {
    var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !window.gsap) return;

    var root = document.querySelector(".cursor");
    var ring = root.querySelector(".cursor__ring");
    var dot = root.querySelector(".cursor__dot");
    var label = root.querySelector(".cursor__label");
    document.documentElement.classList.add("has-cursor");

    var rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    var ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
    var dx = gsap.quickTo(dot, "x", { duration: 0.08 });
    var dy = gsap.quickTo(dot, "y", { duration: 0.08 });
    gsap.set([ring, dot], { x: -100, y: -100 });

    window.addEventListener("pointermove", function (e) {
      rx(e.clientX); ry(e.clientY); dx(e.clientX); dy(e.clientY);
    }, { passive: true });

    document.addEventListener("pointerover", function (e) {
      var media = e.target.closest("[data-cursor]");
      var small = e.target.closest("a, button, [data-cursor-small]");
      root.classList.toggle("is-media", !!media);
      root.classList.toggle("is-small", !media && !!small);
      if (media) label.textContent = media.dataset.cursor;
    });
    document.addEventListener("pointerdown", function () { root.classList.add("is-down"); });
    document.addEventListener("pointerup", function () { root.classList.remove("is-down"); });
    document.documentElement.addEventListener("pointerleave", function () { gsap.to(root, { opacity: 0, duration: 0.2 }); });
    document.documentElement.addEventListener("pointerenter", function () { gsap.to(root, { opacity: 1, duration: 0.2 }); });
  };
})(window.NB = window.NB || {});
