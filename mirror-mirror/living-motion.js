(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const t = (key, params) => window.MirrorI18n?.t ? window.MirrorI18n.t(key, params) : key;

  const initLivingMotion = () => {
    if (document.documentElement.dataset.livingMotionReady === 'true') return;
    document.documentElement.dataset.livingMotionReady = 'true';

    if (!reducedMotion.matches) {
      document.documentElement.classList.add('motion-ready');
    }

    // 1. Staggered Scroll-In Choreography
    const animatedNodes = [...document.querySelectorAll('[data-animate]')];
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-inview');
            revealObserver.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
      );
      for (const node of animatedNodes) revealObserver.observe(node);
    } else {
      for (const node of animatedNodes) node.classList.add('is-inview');
    }

    // 2. Animated Metric Counters (Locale-Aware EN 5,000 vs ES 5.000)
    const counterNodes = [...document.querySelectorAll('[data-count]')];
    const formatCount = (node, value) => {
      const prefix = node.dataset.countPrefix || '';
      const suffix = node.dataset.countSuffix || '';
      const locale = window.MirrorI18n?.locale === 'es' ? 'es-CO' : 'en-US';
      const formatted = value >= 1000 ? Math.round(value).toLocaleString(locale) : String(Math.round(value));
      node.textContent = `${prefix}${formatted}${suffix}`;
    };
    const runCounter = (node) => {
      const target = Number(node.dataset.count);
      if (!Number.isFinite(target)) return;
      if (reducedMotion.matches || node.dataset.counted === 'true') {
        formatCount(node, target);
        node.dataset.counted = 'true';
        return;
      }
      node.dataset.counted = 'true';
      const duration = 1150;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 4);
        formatCount(node, target * eased);
        if (progress < 1) requestAnimationFrame(step);
        else formatCount(node, target);
      };
      requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
      const countObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            runCounter(entry.target);
            countObserver.unobserve(entry.target);
          }
        },
        { threshold: 0.35 },
      );
      for (const node of counterNodes) countObserver.observe(node);
    } else {
      for (const node of counterNodes) runCounter(node);
    }
    document.addEventListener('mirror:languagechange', () => {
      for (const node of counterNodes) {
        if (node.dataset.counted === 'true') formatCount(node, Number(node.dataset.count));
      }
    });

    // 3. Unified 60fps Scroll Engine (Top Progress + Image Parallax + Setup Timeline)
    const parallaxImages = [...document.querySelectorAll('[data-parallax-img]')];
    const setupStepsList = document.querySelector('.test-steps');
    const setupItems = setupStepsList ? [...setupStepsList.querySelectorAll('li')] : [];
    let scrollTicking = false;

    const updateScrollFrame = () => {
      scrollTicking = false;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollProgress = Math.max(0, Math.min(1, window.scrollY / docHeight));
      document.documentElement.style.setProperty('--scroll-progress', scrollProgress.toFixed(4));

      if (reducedMotion.matches) return;

      const vh = window.innerHeight;
      for (const img of parallaxImages) {
        const container = img.parentElement;
        if (!container) continue;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > vh + 80) continue;
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
        const shift = Math.max(-18, Math.min(18, -centerOffset * 13));
        img.style.setProperty('--parallax-y', `${shift.toFixed(2)}px`);
      }

      if (setupStepsList) {
        const rect = setupStepsList.getBoundingClientRect();
        const triggerLine = vh * 0.68;
        const progress = Math.max(0.08, Math.min(1, (triggerLine - rect.top) / Math.max(1, rect.height * 0.88)));
        setupStepsList.style.setProperty('--timeline-progress', progress.toFixed(3));
        for (const li of setupItems) {
          const itemRect = li.getBoundingClientRect();
          li.classList.toggle('is-reached', itemRect.top <= triggerLine);
        }
      }
    };

    const requestScrollFrame = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollFrame);
      }
    };
    window.addEventListener('scroll', requestScrollFrame, { passive: true });
    window.addEventListener('resize', requestScrollFrame, { passive: true });
    updateScrollFrame();

    // 4. Desktop Tactile 3D Pointer Tilt on Hero Frame
    const heroFrame = document.querySelector('.hero-image');
    if (heroFrame && finePointer.matches && !reducedMotion.matches) {
      heroFrame.addEventListener('pointermove', (event) => {
        const rect = heroFrame.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        heroFrame.style.setProperty('--tilt-y', `${(nx * 5).toFixed(2)}deg`);
        heroFrame.style.setProperty('--tilt-x', `${(-ny * 4).toFixed(2)}deg`);
      });
      heroFrame.addEventListener('pointerleave', () => {
        heroFrame.style.setProperty('--tilt-y', '0deg');
        heroFrame.style.setProperty('--tilt-x', '0deg');
      });
    }

    // 5. Visual Discovery Showcase Sync & Gentle Auto-Cycle (#problem)
    const discoveryRoot = document.querySelector('[data-discovery]');
    if (discoveryRoot) {
      const choiceButtons = [...discoveryRoot.querySelectorAll('[data-discovery-choice]')];
      const visualSlides = [...discoveryRoot.querySelectorAll('[data-discovery-slide]')];
      const panel = discoveryRoot.querySelector('.discovery-panel');
      const kpiMetric = discoveryRoot.querySelector('[data-discovery-kpi]');
      const kpiTag = discoveryRoot.querySelector('[data-discovery-tag]');
      const badgeLabel = discoveryRoot.querySelector('[data-discovery-badge]');
      let activeAudience = discoveryRoot.dataset.discoverySelection || 'mall';
      let cycleTimer = null;
      let discoveryVisible = false;
      let userPinned = false;
      let pointerInside = false;

      const syncDiscoveryVisuals = (audience, animateSwap = false) => {
        activeAudience = audience;
        for (const img of visualSlides) {
          img.classList.toggle('is-active', img.dataset.discoverySlide === audience);
        }
        if (kpiMetric) {
          const key = `gap.discovery.${audience}.kpi`;
          kpiMetric.dataset.i18n = key;
          kpiMetric.textContent = t(key);
        }
        if (kpiTag) {
          const key = `gap.discovery.${audience}.tag`;
          kpiTag.dataset.i18n = key;
          kpiTag.textContent = t(key);
        }
        if (badgeLabel) {
          const key = `gap.discovery.${audience}.badge`;
          badgeLabel.dataset.i18n = key;
          badgeLabel.textContent = t(key);
        }
        for (const btn of choiceButtons) {
          const isCurrent = btn.dataset.discoveryChoice === audience;
          btn.dataset.cycling = String(isCurrent && !userPinned && !pointerInside && discoveryVisible && !reducedMotion.matches);
        }
        if (animateSwap && panel && !reducedMotion.matches) {
          panel.classList.add('is-swapping');
          requestAnimationFrame(() => {
            setTimeout(() => panel.classList.remove('is-swapping'), 110);
          });
        }
      };

      const stopDiscoveryCycle = () => {
        if (cycleTimer) {
          clearInterval(cycleTimer);
          cycleTimer = null;
        }
        for (const btn of choiceButtons) btn.dataset.cycling = 'false';
      };

      const startDiscoveryCycle = () => {
        stopDiscoveryCycle();
        if (userPinned || pointerInside || !discoveryVisible || reducedMotion.matches || document.hidden) return;
        syncDiscoveryVisuals(activeAudience, false);
        cycleTimer = setInterval(() => {
          if (userPinned || pointerInside || !discoveryVisible || document.hidden || document.querySelector('dialog[open]')) return;
          const idx = choiceButtons.findIndex((b) => b.dataset.discoveryChoice === activeAudience);
          const nextBtn = choiceButtons[(idx + 1) % choiceButtons.length];
          if (!nextBtn) return;
          // Advance visual story without marking as an explicit user selection in contact form
          const prevChosen = discoveryRoot.dataset.discoveryChosen;
          nextBtn.click();
          if (prevChosen === 'false') discoveryRoot.dataset.discoveryChosen = 'false';
        }, 5600);
      };

      for (const btn of choiceButtons) {
        btn.addEventListener('pointerdown', () => {
          userPinned = true;
          stopDiscoveryCycle();
        });
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            userPinned = true;
            stopDiscoveryCycle();
          }
        });
      }

      document.addEventListener('mirror:audiencechange', (event) => {
        const next = event.detail?.audience;
        if (!next) return;
        syncDiscoveryVisuals(next, true);
      });
      document.addEventListener('mirror:languagechange', () => {
        syncDiscoveryVisuals(discoveryRoot.dataset.discoverySelection || activeAudience, false);
      });

      discoveryRoot.addEventListener('pointerenter', () => {
        pointerInside = true;
        stopDiscoveryCycle();
      });
      discoveryRoot.addEventListener('pointerleave', () => {
        pointerInside = false;
        startDiscoveryCycle();
      });

      if ('IntersectionObserver' in window) {
        const discObs = new IntersectionObserver(
          ([entry]) => {
            discoveryVisible = entry.isIntersecting;
            if (discoveryVisible) startDiscoveryCycle();
            else stopDiscoveryCycle();
          },
          { threshold: 0.25 },
        );
        discObs.observe(discoveryRoot);
      }
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopDiscoveryCycle();
        else startDiscoveryCycle();
      });
      syncDiscoveryVisuals(activeAudience, false);
    }

    // 6. Interactive 3-Moment 30-Inch Tablet Reel (#live) Synced With Steps 01 / 02 / 03
    const liveSection = document.getElementById('live');
    const liveReel = liveSection?.querySelector('[data-live-reel]');
    if (liveSection && liveReel) {
      const slides = [...liveReel.querySelectorAll('[data-reel-slide]')];
      const stepItems = [...liveSection.querySelectorAll('.simple-steps > li')];
      const hudText = liveReel.querySelector('[data-reel-hud]');
      const toggleBtn = liveReel.querySelector('[data-reel-toggle]');
      const toggleIcon = liveReel.querySelector('[data-reel-icon]');
      const toggleLabel = liveReel.querySelector('[data-reel-label]');
      let index = 0;
      let paused = reducedMotion.matches;
      let visible = false;
      let timer = null;

      const renderReel = () => {
        liveReel.dataset.paused = String(paused);
        for (let i = 0; i < slides.length; i++) {
          const active = i === index;
          if (active && !slides[i].classList.contains('is-active')) {
            // Restart Ken-Burns animation cleanly on newly activated slide
            slides[i].classList.remove('is-active');
            void slides[i].offsetWidth;
          }
          slides[i].classList.toggle('is-active', active);
        }
        for (let i = 0; i < stepItems.length; i++) {
          stepItems[i].classList.toggle('is-active', i === index);
        }
        if (hudText) {
          const hudKey = `live.reel.hud.${index}`;
          hudText.dataset.i18n = hudKey;
          hudText.textContent = t(hudKey);
        }
        if (toggleBtn && toggleLabel && toggleIcon) {
          toggleBtn.setAttribute('aria-pressed', String(paused));
          toggleBtn.setAttribute('aria-label', t(paused ? 'runtime.cinematic.playLabel' : 'runtime.cinematic.pauseLabel'));
          toggleLabel.textContent = t(paused ? 'runtime.cinematic.play' : 'runtime.cinematic.pause');
          toggleIcon.textContent = paused ? '▶' : 'Ⅱ';
        }
      };

      const stopReel = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };
      const startReel = () => {
        stopReel();
        if (paused || !visible || document.hidden || reducedMotion.matches) return;
        timer = setInterval(() => {
          if (paused || !visible || document.hidden || document.querySelector('dialog[open]')) return;
          index = (index + 1) % slides.length;
          renderReel();
        }, 4400);
      };

      stepItems.forEach((item, idx) => {
        item.setAttribute('tabindex', '0');
        const activate = () => {
          index = idx % slides.length;
          renderReel();
          startReel();
        };
        item.addEventListener('click', activate);
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });

      toggleBtn?.addEventListener('click', () => {
        paused = !paused;
        renderReel();
        if (paused) stopReel();
        else startReel();
      });

      document.addEventListener('mirror:languagechange', renderReel);
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopReel();
        else startReel();
      });

      if ('IntersectionObserver' in window) {
        const reelObs = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            if (visible) startReel();
            else stopReel();
          },
          { threshold: 0.2 },
        );
        reelObs.observe(liveReel);
      }
      renderReel();
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLivingMotion, { once: true });
  } else {
    initLivingMotion();
  }
})();
