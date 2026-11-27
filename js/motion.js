/* ==========================================================================
   SAMBONI TOURS AND SAFARI — LENIS + GSAP SCROLLTRIGGER MOTION ENGINE
   ========================================================================== */

(function () {
  let lenisInstance = null;
  let gsapTickerBound = false;

  function isMotionEnabled() {
    return !document.documentElement.classList.contains("reduced-motion");
  }

  function onGsapTick(time) {
    if (lenisInstance) {
      lenisInstance.raf(time * 1000);
    }
  }

  function initMotion() {
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    if (hasGSAP) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.ScrollTrigger.config({ ignoreMobileResize: true });
    }

    const isCoarsePointer = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (typeof window.Lenis !== "undefined" && isMotionEnabled() && !lenisInstance && !isCoarsePointer) {
      lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });

      if (hasGSAP) {
        lenisInstance.on("scroll", window.ScrollTrigger.update);
        if (!gsapTickerBound) {
          window.gsap.ticker.add(onGsapTick);
          window.gsap.ticker.lagSmoothing(0);
          gsapTickerBound = true;
        }
      } else {
        const raf = (t) => {
          if (!lenisInstance) return;
          lenisInstance.raf(t);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      }
    }

    // Subtle reveal animation for inner page cards (never leaves content hidden if GSAP fails)
    if (hasGSAP && isMotionEnabled()) {
      const reveals = document.querySelectorAll("[data-reveal]");
      reveals.forEach((el) => {
        window.gsap.fromTo(
          el,
          { y: 28, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true
            }
          }
        );
      });
    }
  }

  window.addEventListener("samboni:motion-change", (e) => {
    if (!e.detail.enabled && lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    } else if (e.detail.enabled && !lenisInstance && typeof window.Lenis !== "undefined") {
      initMotion();
    }
    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.refresh();
    }
  });

  window.SAMBONI_MOTION = {
    isMotionEnabled,
    getLenis: () => lenisInstance
  };

  window.addEventListener("DOMContentLoaded", initMotion);
})();
