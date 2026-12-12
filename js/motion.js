/* حركات GSAP: دخول متتابع للبطل، وكشف البطاقات عند التمرير */
(function (NB) {
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  NB.initHero = function () {
    if (!window.gsap || calm) return;
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from("[data-hero='line']", { yPercent: 110, duration: 1.1, stagger: 0.12 })
      .from("[data-hero='fade']", { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.7")
      .from("[data-hero='media']", { clipPath: "inset(18% 18% 18% 18% round 999px)", opacity: 0, duration: 1.2 }, 0.15);
  };

  NB.initCards = function () {
    if (!window.gsap || !window.ScrollTrigger || calm) return;
    gsap.registerPlugin(ScrollTrigger);
    var cards = gsap.utils.toArray("[data-card]");
    gsap.set(cards, { opacity: 0, y: 48 });
    ScrollTrigger.batch(cards, {
      start: "top 88%", once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.12, overwrite: true });
      }
    });
    gsap.from(".steps li, .contact h2", {
      opacity: 0, y: 32, duration: 0.8, ease: "expo.out", stagger: 0.1,
      scrollTrigger: { trigger: ".steps", start: "top 85%", once: true }
    });
  };

  /* تشغيل الفيديو عند ظهوره فقط، وإيقافه عند الخروج لتوفير الأداء */
  NB.initVideos = function () {
    var vids = document.querySelectorAll("video");
    if (calm || !("IntersectionObserver" in window)) { vids.forEach(function (v) { v.removeAttribute("autoplay"); v.pause(); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { v.preload = "auto"; v.play().catch(function () {}); } else v.pause();
      });
    }, { threshold: 0.35 });
    vids.forEach(function (v) { io.observe(v); });
  };
})(window.NB = window.NB || {});
