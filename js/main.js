/* نقطة الدخول: تشغيل الوحدات بالترتيب */
(function (NB) {
  document.getElementById("year").textContent = new Date().getFullYear();
  NB.initHero();
  NB.initCards();
  NB.initCursor();
  NB.initVideos();
})(window.NB);
