// Mark the current nav link active based on the page path
(function highlightNav(){
  var links = document.querySelectorAll('.nav-links a[data-nav]');
  var here = (window.location.pathname.split('/').pop() || 'index.html');
  links.forEach(function(a){
    if (a.getAttribute('data-nav') === here) a.classList.add('active');
  });
})();

// Count-up animation for scoreboard digits (respects reduced-motion)
function animateCount(el, target, opts){
  opts = opts || {};
  var duration = opts.duration || 1100;
  var decimals = opts.decimals || 0;
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced){
    el.textContent = target.toFixed(decimals);
    return;
  }
  var start = null;
  function step(ts){
    if (!start) start = ts;
    var progress = Math.min((ts - start) / duration, 1);
    var eased = 1 - Math.pow(1 - progress, 3);
    var value = target * eased;
    el.textContent = value.toFixed(decimals);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target.toFixed(decimals);
  }
  requestAnimationFrame(step);
}

document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('[data-count]').forEach(function(el){
    var target = parseFloat(el.getAttribute('data-count'));
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    animateCount(el, target, { decimals: decimals });
  });
});
