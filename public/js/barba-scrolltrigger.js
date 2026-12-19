(function () {
  if (window.__ech0BarbaScrollTriggerBound) return;

  function refreshScrollTriggers(nextContainer) {
    if (!window.ScrollTrigger) return;

    ScrollTrigger.getAll().forEach(function (trigger) {
      if (trigger.trigger && !trigger.trigger.isConnected) trigger.kill();
    });

    if (window.lenis && typeof window.lenis.resize === "function") {
      window.lenis.resize();
    }

    ScrollTrigger.refresh();

    if (!nextContainer) return;
    nextContainer.querySelectorAll("img").forEach(function (img) {
      if (img.complete) return;
      img.addEventListener("load", function () {
        ScrollTrigger.refresh();
      }, { once: true });
    });
  }

  function bind() {
    if (!window.barba || !barba.hooks || window.__ech0BarbaScrollTriggerBound) return false;
    window.__ech0BarbaScrollTriggerBound = true;

    // The footer sits outside the Barba container, so its wordmark ScrollTrigger
    // keeps the previous page's start position after a project navigation.
    // Recalculate once the new page layout is in place.
    barba.hooks.afterEnter(function (data) {
      var nextContainer = data && data.next && data.next.container;
      requestAnimationFrame(function () {
        refreshScrollTriggers(nextContainer);
        setTimeout(function () {
          refreshScrollTriggers(nextContainer);
        }, 350);
      });
    });

    return true;
  }

  if (bind()) return;

  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (bind() || tries > 40) clearInterval(timer);
  }, 50);
})();
