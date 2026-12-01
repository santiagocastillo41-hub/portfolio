/* Shared motion for every page: smooth wheel scrolling (Lenis) and in-page anchors.
   Touch keeps native scrolling; reduced motion keeps the browser default. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || typeof Lenis === 'undefined') return;
  var lenis = new Lenis({
    duration: 1.1,
    easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, // expo out
    smoothWheel: true,
    anchors: { offset: -68 } // clear the sticky header
  });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  window.__lenis = lenis;
})();
