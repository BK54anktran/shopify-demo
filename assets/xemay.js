/* Hiện dần khi cuộn tới; không có JS thì vẫn hiện bình thường */
(function () {
  var els = document.querySelectorAll('.xm-rv');
  if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('xm-in'); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('xm-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
