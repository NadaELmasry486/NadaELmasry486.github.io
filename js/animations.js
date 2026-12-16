/**
 * ============================================================================
 * ANIMATIONS, CANVAS PARTICLES, SCROLL REVEAL & CUSTOM CURSOR (js/animations.js)
 * ============================================================================
 * Performance-optimized animations respecting prefers-reduced-motion and
 * disabling custom cursor on touch / coarse-pointer devices.
 * ============================================================================
 */

(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let revealObserver = null;
  let canvasState = null;

  /* --------------------------------------------------------------------------
     1. LOADING SCREEN
     -------------------------------------------------------------------------- */
  function initLoadingScreen() {
    const loader = document.getElementById("loading-screen");
    if (!loader) return;

    let dismissed = false;
    function dismissLoader() {
      if (dismissed) return;
      dismissed = true;
      loader.classList.add("is-hidden");
      loader.setAttribute("aria-hidden", "true");
    }

    // Dismiss promptly after page resources load (with brief polished reveal)
    window.addEventListener("load", function () {
      window.setTimeout(dismissLoader, 380);
    });

    // Hard safety timeout so the loader can never block the website
    window.setTimeout(dismissLoader, 1800);
  }

  /* --------------------------------------------------------------------------
     2. ANIMATED PARTICLE & NEURAL LINK BACKGROUND CANVAS
     -------------------------------------------------------------------------- */
  function getParticleRgb() {
    const style = getComputedStyle(document.documentElement);
    return style.getPropertyValue("--particle-rgb").trim() || "221, 174, 173";
  }

  function initBackgroundCanvas() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas || prefersReducedMotion.matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    let particleRgb = getParticleRgb();

    function createParticles() {
      const area = width * height;
      const targetCount = Math.min(48, Math.max(18, Math.floor(area / 32000)));
      particles = [];
      for (let i = 0; i < targetCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          radius: Math.random() * 1.8 + 1.1,
          alpha: Math.random() * 0.4 + 0.25,
        });
      }
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = 140;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(" + particleRgb + ", " + p.alpha + ")";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(" + particleRgb + ", " + lineAlpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(drawFrame);
    }

    function start() {
      if (rafId !== null || document.hidden) return;
      rafId = window.requestAnimationFrame(drawFrame);
    }

    function stop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    start();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("portfolio:themechange", function () {
      window.setTimeout(function () {
        particleRgb = getParticleRgb();
      }, 60);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    canvasState = { start: start, stop: stop };
  }

  /* --------------------------------------------------------------------------
     3. SCROLL REVEAL (INTERSECTION OBSERVER)
     -------------------------------------------------------------------------- */
  function observeReveals() {
    const targets = document.querySelectorAll(".reveal:not(.is-revealed)");
    if (!targets.length) return;

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const stagger = entry.target.getAttribute("data-stagger");
            if (stagger) {
              entry.target.style.setProperty("--stagger-index", stagger);
            }
            entry.target.classList.add("is-revealed");
            revealObserver.unobserve(entry.target);
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -40px 0px",
        }
      );
    }

    targets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     4. SUBTLE SCROLL PARALLAX
     -------------------------------------------------------------------------- */
  function initParallax() {
    if (prefersReducedMotion.matches) return;
    const parallaxNodes = document.querySelectorAll("[data-parallax]");
    if (!parallaxNodes.length) return;

    let ticking = false;
    function updateParallax() {
      ticking = false;
      if (window.innerWidth < 960) {
        parallaxNodes.forEach(function (node) {
          node.style.transform = "";
        });
        return;
      }
      const scrollY = window.scrollY;
      parallaxNodes.forEach(function (node) {
        const factor = parseFloat(node.getAttribute("data-parallax")) || 0.05;
        const offset = Math.min(36, scrollY * factor);
        node.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      });
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
  }

  /* --------------------------------------------------------------------------
     5. CUSTOM TRAILING CURSOR (DESKTOP FINE POINTER ONLY)
     -------------------------------------------------------------------------- */
  function initCustomCursor() {
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!finePointer || coarsePointer || prefersReducedMotion.matches) {
      return;
    }

    let enabled = false;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    function enableCursor() {
      if (enabled) return;
      enabled = true;
      document.body.classList.add("custom-cursor-enabled");
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
      if (!rafId) renderCursor();
    }

    function disableCursor() {
      enabled = false;
      document.body.classList.remove("custom-cursor-enabled");
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function renderCursor() {
      if (!enabled) return;
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      dot.style.transform = "translate3d(" + mouseX + "px, " + mouseY + "px, 0)";
      ring.style.transform = "translate3d(" + ringX.toFixed(2) + "px, " + ringY.toFixed(2) + "px, 0)";

      rafId = window.requestAnimationFrame(renderCursor);
    }

    document.addEventListener(
      "mousemove",
      function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!enabled) {
          ringX = mouseX;
          ringY = mouseY;
          enableCursor();
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", function () {
      dot.classList.remove("is-visible");
      ring.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", function () {
      if (enabled) {
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }
    });

    document.addEventListener("mousedown", function () {
      ring.classList.add("is-pressed");
    });

    document.addEventListener("mouseup", function () {
      ring.classList.remove("is-pressed");
    });

    // Event delegation for interactive controls & cards
    document.addEventListener("mouseover", function (e) {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const interactive = target.closest('a, button, input, textarea, [data-cursor="interactive"]');
      const card = target.closest('[data-cursor="card"], .glass-card');
      if (interactive) {
        ring.classList.add("is-hovering");
        ring.classList.remove("is-card");
      } else if (card) {
        ring.classList.add("is-card");
        ring.classList.remove("is-hovering");
      } else {
        ring.classList.remove("is-hovering", "is-card");
      }
    });

    // Immediately disable custom cursor if a touch event occurs (hybrid devices)
    window.addEventListener("touchstart", disableCursor, { passive: true });
  }

  function initAnimations() {
    initLoadingScreen();
    initBackgroundCanvas();
    observeReveals();
    initParallax();
    initCustomCursor();
  }

  window.PortfolioAnimations = {
    init: initAnimations,
    observeReveals: observeReveals,
    canvasState: canvasState,
  };
})();
