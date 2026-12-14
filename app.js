(() => {
  'use strict';

  // =========================================================================
  // 0. ALWAYS START AT THE VERY TOP (NEVER RESTORE OLD SCROLL POSITION)
  // =========================================================================
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  function forceTopStart() {
    if (window.location.hash) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (_e) {
        // Ignore on restricted file:// origins
      }
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }

  forceTopStart();
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      forceTopStart();
    }
  });
  window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
  });

  const PORTRAIT_SRC = 'aryan.png';
  const CONTACT_EMAIL = 'wagervisualsff@gmail.com';

  const PRELOADER_LINES = [
    'loading zero-bloat aura...',
    'no cap, fonts & pixels almost ready...',
    'locked in. welcome 😎',
  ];

  const THAW_MODES = {
    frost: {
      headline: 'Inhale • 5.5s',
      caption: 'Calm frost-glass breathing rhythm & synthesized chimes.',
      bars: [42, 68, 86, 94, 80, 62, 46],
      glow: 'radial-gradient(circle at 85% 20%, rgba(147, 197, 253, 0.24), transparent 62%)',
      accentColor: '#BAE6FD',
      tone: 520,
    },
    hearth: {
      headline: 'Hold Flame • 6.0s',
      caption: 'Press & hold to melt frost into warm amber sunset.',
      bars: [58, 76, 88, 96, 84, 72, 64],
      glow: 'radial-gradient(circle at 85% 20%, rgba(247, 208, 70, 0.28), transparent 62%)',
      accentColor: '#F7D046',
      tone: 600,
    },
    bloom: {
      headline: 'Keepsake Ready',
      caption: 'Warm sunset card, PNG export & AI reflection companion.',
      bars: [76, 88, 92, 98, 90, 84, 78],
      glow: 'radial-gradient(circle at 85% 20%, rgba(251, 146, 60, 0.30), transparent 62%)',
      accentColor: '#FDBA74',
      tone: 690,
    },
  };

  const PROOF_CODE = {
    dom: `// Deterministic DOM updates without virtual-DOM diffing overhead
const updateClock = () => {
  const ist = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit', minute: '2-digit', hour12: true
  }).format(new Date()).toUpperCase();
  clockEl.textContent = \`\${ist} IST\`;
};`,
    audio: `// Zero-asset mechanical UI tick synthesized via Web Audio API
const osc = audioCtx.createOscillator();
const gain = audioCtx.createGain();
osc.frequency.setValueAtTime(480, now);
osc.frequency.exponentialRampToValueAtTime(190, now + 0.032);
gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
osc.connect(gain).connect(audioCtx.destination);`,
    a11y: `/* Fluid viewport scaling + WCAG AAA tactile contrast */
.hero-display {
  font-family: 'Fraunces', serif;
  font-size: clamp(3.15rem, 13.8vw, 10.6rem);
  line-height: 0.87;
  letter-spacing: -0.04em;
}`,
  };

  // =========================================================================
  // 1. WEB AUDIO SYNTHESIZER (ON BY DEFAULT + AUTO-UNLOCK ON FIRST TAP)
  // =========================================================================
  let soundEnabled = true;
  let audioCtx = null;

  function ensureAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window['webkitAudioContext'];
      if (AudioCtx) {
        try {
          audioCtx = new AudioCtx();
        } catch (_e) {
          return null;
        }
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function bindAudioUnlock() {
    const unlock = () => {
      if (soundEnabled) ensureAudioContext();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  }

  function playUiSound(type = 'tick', freqOverride = 0) {
    if (!soundEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    if (type === 'confirm') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
      return;
    }

    if (type === 'chime') {
      const startFreq = freqOverride || 560;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(startFreq * 1.25, now + 0.09);
      gain.gain.setValueAtTime(0.065, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.15);
      return;
    }

    osc.type = 'sine';
    osc.frequency.setValueAtTime(type === 'toggle' ? 660 : 500, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.032);
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  function syncSoundUi() {
    document.querySelectorAll('[data-toggle-sound]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(soundEnabled));
    });
    document.querySelectorAll('[data-sound-label]').forEach((el) => {
      el.textContent = soundEnabled ? 'ON' : 'OFF';
    });
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    syncSoundUi();
    if (soundEnabled) {
      playUiSound('toggle');
    }
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
      return;
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (_e) {
      // Ignore if unsupported
    }
  }

  // =========================================================================
  // 2. ASSET-AWARE PRELOADER
  // =========================================================================
  function initPreloader(onReadyCallback) {
    const preloader = document.getElementById('preloader');
    const barFill = document.getElementById('preloader-bar-fill');
    const pctEl = document.getElementById('preloader-pct');
    const statusEl = document.getElementById('preloader-status');

    if (!preloader) {
      forceTopStart();
      document.body.classList.add('is-ready');
      onReadyCallback();
      return;
    }

    let progress = 8;
    let assetsReady = false;
    let activeLineIdx = 0;
    let done = false;
    const startedAt = performance.now();
    const MIN_DURATION_MS = 1250;

    const waitForFonts =
      'fonts' in document && document.fonts && document.fonts.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const waitForPortrait = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(undefined);
      img.onerror = () => resolve(undefined);
      img.src = PORTRAIT_SRC;
      window.setTimeout(() => resolve(undefined), 2400);
    });

    Promise.all([waitForFonts, waitForPortrait]).then(() => {
      assetsReady = true;
    });

    function setLine(idx) {
      if (!statusEl || idx === activeLineIdx) return;
      activeLineIdx = idx;
      statusEl.classList.add('is-swapping');
      window.setTimeout(() => {
        statusEl.textContent = PRELOADER_LINES[idx];
        statusEl.classList.remove('is-swapping');
      }, 120);
    }

    const timer = window.setInterval(() => {
      if (done) return;
      const elapsed = performance.now() - startedAt;
      const timeFraction = Math.min(elapsed / MIN_DURATION_MS, 1);

      if (assetsReady && timeFraction >= 1) {
        progress = 100;
      } else {
        const target = assetsReady
          ? Math.min(99, Math.round(12 + timeFraction * 87))
          : Math.min(86, Math.round(12 + timeFraction * 72));
        progress = Math.max(progress, target);
      }

      if (barFill) barFill.style.width = `${progress}%`;
      if (pctEl) pctEl.textContent = `${progress}%`;

      const nextLine = progress < 48 ? 0 : progress < 92 ? 1 : 2;
      setLine(nextLine);

      if (progress >= 100) {
        done = true;
        window.clearInterval(timer);
        window.setTimeout(() => {
          forceTopStart();
          preloader.classList.add('is-exiting');
          document.body.classList.add('is-ready');
          onReadyCallback();
          window.setTimeout(() => {
            preloader.hidden = true;
          }, 540);
        }, 240);
      }
    }, 32);
  }

  // =========================================================================
  // 3. LIVE IST CLOCK (DEHRADUN, IN)
  // =========================================================================
  function initClock() {
    const clockNodes = document.querySelectorAll('[data-ist-clock]');
    if (!clockNodes.length) return;

    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
          .format(new Date())
          .toUpperCase();

        const text = `DEHRADUN, IN • ${formatted} IST • LOCKED IN`;
        clockNodes.forEach((el) => {
          el.textContent = text;
        });
      } catch (_e) {
        // Ignore
      }
    };

    update();
    window.setInterval(update, 15000);
  }

  // =========================================================================
  // 4. HERO PORTRAIT MASK AUTO-SYNC & INTERACTIVE THOUGHT BUBBLE
  // =========================================================================
  function initHero() {
    const portrait = document.getElementById('hero-portrait');
    const fallback = document.getElementById('portrait-fallback');
    const maskLayer = document.getElementById('hero-mask-layer');

    let syncMaskSize = () => {};

    if (portrait && maskLayer) {
      maskLayer.style.webkitMaskImage = `url("${PORTRAIT_SRC}")`;
      maskLayer.style.maskImage = `url("${PORTRAIT_SRC}")`;

      syncMaskSize = () => {
        if (portrait.hidden) return;
        const rect = portrait.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const val = `${rect.width.toFixed(1)}px ${rect.height.toFixed(1)}px`;
          maskLayer.style.webkitMaskSize = val;
          maskLayer.style.maskSize = val;
        }
      };

      portrait.addEventListener('load', () => {
        syncMaskSize();
        window.requestAnimationFrame(syncMaskSize);
      });

      portrait.addEventListener('error', () => {
        portrait.hidden = true;
        maskLayer.hidden = true;
        if (fallback) fallback.hidden = false;
      });

      if (portrait.complete) {
        if (portrait.naturalWidth > 0) {
          syncMaskSize();
        } else {
          portrait.hidden = true;
          maskLayer.hidden = true;
          if (fallback) fallback.hidden = false;
        }
      }

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(syncMaskSize);
        ro.observe(portrait);
      }
      window.addEventListener('resize', syncMaskSize, { passive: true });
      window.addEventListener('orientationchange', () => {
        window.setTimeout(syncMaskSize, 120);
      });
      if ('fonts' in document && document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncMaskSize).catch(() => {});
      }
    }

    // Thought Bubble Tap-to-Flip (Mirror Poem <-> Talk is Cheap)
    const bubbleBtn = document.getElementById('hero-bubble-btn');
    const poemPanel = document.getElementById('bubble-content-poem');
    const codePanel = document.getElementById('bubble-content-code');

    if (bubbleBtn && poemPanel && codePanel) {
      bubbleBtn.addEventListener('click', () => {
        const nextMode = bubbleBtn.getAttribute('data-bubble-mode') === 'poem' ? 'code' : 'poem';
        playUiSound('chime', nextMode === 'code' ? 620 : 520);
        bubbleBtn.setAttribute('data-bubble-mode', nextMode);
        poemPanel.hidden = nextMode !== 'poem';
        codePanel.hidden = nextMode !== 'code';
      });
    }

    return syncMaskSize;
  }

  // =========================================================================
  // 5. ZERO-THRASH LIVE 1:1 SCROLL ENGINE (ZERO LAG, INSTANT STOP, ZERO DRIFT)
  // =========================================================================
  function initScrollEngine() {
    const progressBar = document.getElementById('scroll-progress');
    const heroSection = document.getElementById('hero');
    const heroName = document.getElementById('hero-name-parallax');
    const heroPortrait = document.getElementById('hero-portrait-parallax');
    const heroMask = document.getElementById('hero-mask-layer');
    const heroOutline = document.getElementById('hero-outline-parallax');
    const heroSticker = document.getElementById('hero-sticker-parallax');
    const heroBubble = document.getElementById('hero-bubble-parallax');
    const heroBio = document.getElementById('hero-bio-parallax');

    const topGlow = document.getElementById('ambient-top-glow');
    const midGlow = document.getElementById('ambient-mid-glow');
    const leftStar = document.getElementById('ambient-left-star');
    const rightChip = document.getElementById('ambient-right-chip');
    const rightDot = document.getElementById('ambient-right-dot');

    const timeline = document.getElementById('story-timeline');
    const timelineFill = document.getElementById('timeline-track-fill');

    const parallaxItems = Array.from(document.querySelectorAll('[data-parallax]')).map((el) => ({
      el,
      offset: parseFloat(el.getAttribute('data-parallax') || '-14'),
      top: 0,
      height: 0,
    }));

    const navSectionIds = ['work', 'proof', 'story', 'ping'];
    const navSections = navSectionIds
      .map((id) => ({ id, el: document.getElementById(id), top: 0 }))
      .filter((item) => item.el !== null);

    const navLinks = Array.from(document.querySelectorAll('[data-section-link]'));
    const revealItems = Array.from(document.querySelectorAll('.reveal')).map((el) => ({
      el,
      top: 0,
      shown: false,
    }));

    // Cached layout metrics (recomputed ONLY on resize/font load — ZERO layout reads during scroll!)
    let vh = window.innerHeight || 1;
    let maxScroll = 1;
    let heroTop = 0;
    let heroHeight = 1;
    let timelineTop = 0;
    let timelineHeight = 1;
    let isWideDesktop = window.innerWidth >= 1280;
    let lastActiveId = '__init__';

    const getScrollTop = () =>
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    function measureLayout() {
      const scrollY = getScrollTop();
      vh = window.innerHeight || document.documentElement.clientHeight || 1;
      isWideDesktop = window.innerWidth >= 1280;

      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      maxScroll = Math.max(1, docHeight - vh);

      if (heroSection) {
        const r = heroSection.getBoundingClientRect();
        heroTop = r.top + scrollY;
        heroHeight = Math.max(1, r.height);
      }

      if (timeline) {
        const r = timeline.getBoundingClientRect();
        timelineTop = r.top + scrollY;
        timelineHeight = Math.max(1, r.height);
      }

      for (let i = 0; i < navSections.length; i++) {
        const sec = navSections[i];
        if (sec.el) {
          sec.top = sec.el.getBoundingClientRect().top + scrollY;
        }
      }

      for (let i = 0; i < parallaxItems.length; i++) {
        const item = parallaxItems[i];
        let top = 0;
        let node = item.el;
        while (node) {
          top += node.offsetTop;
          node = node.offsetParent;
        }
        item.top = top;
        item.height = Math.max(1, item.el.offsetHeight);
      }

      for (let i = 0; i < revealItems.length; i++) {
        const rItem = revealItems[i];
        if (!rItem.shown) {
          let top = 0;
          let node = rItem.el;
          while (node) {
            top += node.offsetTop;
            node = node.offsetParent;
          }
          rItem.top = top;
        }
      }
    }

    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

    // Pure-arithmetic live scroll paint (ZERO DOM layout reads -> zero lag, stops instantaneously!)
    function paintScroll() {
      const scrollY = getScrollTop();
      const docProgress = clamp01(scrollY / maxScroll);

      // 1) Top hairline progress
      if (progressBar) {
        progressBar.style.transform = `scaleX(${docProgress.toFixed(4)}) translateZ(0)`;
      }

      // 2) Deterministic active section scroll spy (cleanly inactive at top #hero)
      const triggerLine = scrollY + vh * 0.36;
      let activeId = '';
      for (let i = 0; i < navSections.length; i++) {
        if (navSections[i].top <= triggerLine) {
          activeId = navSections[i].id;
        }
      }
      if (activeId !== lastActiveId) {
        lastActiveId = activeId;
        for (let i = 0; i < navLinks.length; i++) {
          const link = navLinks[i];
          link.classList.toggle('is-active', link.getAttribute('data-section-link') === activeId);
        }
      }

      // 3) Instant fast-scroll-proof reveals (zero stalls even on super-fast flicks)
      const revealCutoff = scrollY + vh + 90;
      for (let i = 0; i < revealItems.length; i++) {
        const rItem = revealItems[i];
        if (!rItem.shown && rItem.top <= revealCutoff) {
          rItem.shown = true;
          rItem.el.classList.add('is-visible');
        }
      }

      // 4) Live 1:1 Hero Parallax (ARYAN PANDEY moves slightly faster, portrait slightly slower, white outline 100% locked)
      const hProgress = clamp01((scrollY - heroTop) / heroHeight);
      const nameY = -44 * hProgress;
      const portraitY = -12 * hProgress;
      const outlineRelY = nameY - portraitY;

      if (heroName) heroName.style.transform = `translate3d(0,${nameY.toFixed(2)}px,0)`;
      if (heroPortrait) heroPortrait.style.transform = `translate3d(0,${portraitY.toFixed(2)}px,0)`;
      if (heroMask) heroMask.style.transform = `translate3d(0,${portraitY.toFixed(2)}px,0)`;
      if (heroOutline) heroOutline.style.transform = `translate3d(0,${outlineRelY.toFixed(2)}px,0)`;
      if (heroSticker) heroSticker.style.transform = `translate3d(0,${(-34 * hProgress).toFixed(2)}px,0)`;
      if (heroBubble) heroBubble.style.transform = `translate3d(0,${(-46 * hProgress).toFixed(2)}px,0)`;
      if (heroBio) heroBio.style.transform = `translate3d(0,${(-14 * hProgress).toFixed(2)}px,0)`;

      // 5) Story Timeline live ink rail fill
      if (timelineFill) {
        const startPx = vh * 0.82;
        const endPx = vh * 0.62;
        const total = Math.max(1, timelineHeight + (startPx - endPx));
        const p = clamp01((scrollY + startPx - timelineTop) / total);
        timelineFill.style.transform = `scaleY(${p.toFixed(4)}) translateZ(0)`;
      }

      // 6) Ambient glows & wide desktop gutter motifs
      if (topGlow) topGlow.style.transform = `translate3d(0,${(-220 * docProgress).toFixed(1)}px,0)`;
      if (midGlow) midGlow.style.transform = `translate3d(0,${(110 - 420 * docProgress).toFixed(1)}px,0)`;
      if (isWideDesktop) {
        if (leftStar) {
          leftStar.style.transform = `translate3d(0,${(80 - 600 * docProgress).toFixed(1)}px,0) rotate(${(140 * docProgress).toFixed(1)}deg)`;
        }
        if (rightChip) {
          rightChip.style.transform = `translate3d(0,${(200 - 880 * docProgress).toFixed(1)}px,0)`;
        }
        if (rightDot) {
          rightDot.style.transform = `translate3d(0,${(340 - 820 * docProgress).toFixed(1)}px,0)`;
        }
      }

      // 7) Section Parallax Layers (only touch elements near viewport)
      const viewTop = scrollY - 180;
      const viewBottom = scrollY + vh + 180;
      for (let i = 0; i < parallaxItems.length; i++) {
        const item = parallaxItems[i];
        if (item.top + item.height < viewTop || item.top > viewBottom) continue;
        const p = clamp01((scrollY + vh - item.top) / (vh + item.height));
        const y = item.offset * (p - 0.5);
        item.el.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
      }
    }

    // Immediate direct paint on scroll — ZERO artificial lag, stops instantaneously with finger!
    window.addEventListener('scroll', paintScroll, { passive: true });

    let resizeTimer = 0;
    const handleResize = () => {
      measureLayout();
      paintScroll();
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measureLayout();
        paintScroll();
      }, 160);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    if ('fonts' in document && document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleResize).catch(() => {});
    }

    measureLayout();
    paintScroll();

    return () => {
      measureLayout();
      paintScroll();
    };
  }

  // =========================================================================
  // 6. SMOOTH IN-PAGE ANCHOR SCROLLING (NO URL HASH LEFT BEHIND)
  // =========================================================================
  function initSmoothAnchors() {
    document.querySelectorAll('[data-scroll-target]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('data-scroll-target');
        if (!targetId) return;
        e.preventDefault();
        if (targetId === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // =========================================================================
  // 7. INTERACTIVE THAW. PREVIEW WIDGET
  // =========================================================================
  function initThawPreview() {
    const stage = document.getElementById('thaw-preview-stage');
    const readoutInner = document.getElementById('thaw-readout-inner');
    const headlineEl = document.getElementById('thaw-headline');
    const captionEl = document.getElementById('thaw-caption');
    const barsWrap = document.getElementById('thaw-bars');
    const tabs = Array.from(document.querySelectorAll('[data-thaw-mode]'));

    if (!stage || !headlineEl || !captionEl || !barsWrap || !tabs.length) return;
    const barEls = Array.from(barsWrap.querySelectorAll('.preview-bar'));

    function applyMode(modeId, animate) {
      const mode = THAW_MODES[modeId] || THAW_MODES.frost;
      tabs.forEach((btn) => {
        const active = btn.getAttribute('data-thaw-mode') === modeId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      stage.style.background = mode.glow;

      const updateReadout = () => {
        headlineEl.textContent = mode.headline;
        headlineEl.style.color = mode.accentColor;
        captionEl.textContent = mode.caption;
        if (readoutInner) readoutInner.classList.remove('is-swapping');
      };

      if (animate && readoutInner) {
        readoutInner.classList.add('is-swapping');
        window.setTimeout(updateReadout, 130);
      } else {
        updateReadout();
      }

      barEls.forEach((bar, idx) => {
        bar.style.transitionDelay = `${idx * 25}ms`;
        bar.style.height = `${mode.bars[idx] || 50}%`;
        bar.style.backgroundColor = mode.accentColor;
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const modeId = btn.getAttribute('data-thaw-mode') || 'frost';
        const mode = THAW_MODES[modeId] || THAW_MODES.frost;
        playUiSound('chime', mode.tone);
        applyMode(modeId, true);
      });
    });

    applyMode('frost', false);
  }

  // =========================================================================
  // 8. ENGINEERING PROOF CODE TABS & COPY
  // =========================================================================
  function initProofTabs() {
    const tabs = Array.from(document.querySelectorAll('[data-proof-tab]'));
    const codePre = document.getElementById('proof-code-pre');
    const codeText = document.getElementById('proof-code-text');
    const copyBtn = document.getElementById('proof-copy-btn');

    if (!codeText || !tabs.length) return;

    let activeId = 'dom';
    let copyTimer = 0;

    function setTab(id, animate) {
      activeId = PROOF_CODE[id] ? id : 'dom';
      tabs.forEach((btn) => {
        const active = btn.getAttribute('data-proof-tab') === activeId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      if (copyBtn) copyBtn.textContent = 'COPY CODE';

      const applyText = () => {
        codeText.textContent = PROOF_CODE[activeId];
        if (codePre) codePre.classList.remove('is-swapping');
      };

      if (animate && codePre) {
        codePre.classList.add('is-swapping');
        window.setTimeout(applyText, 120);
      } else {
        applyText();
      }
    }

    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        playUiSound('tick');
        setTab(btn.getAttribute('data-proof-tab') || 'dom', true);
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        playUiSound('confirm');
        copyText(PROOF_CODE[activeId]);
        copyBtn.textContent = 'COPIED ✓';
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.textContent = 'COPY CODE';
        }, 1800);
      });
    }

    setTab('dom', false);
  }

  // =========================================================================
  // 9. SOUND CONTROLS, EMAIL COPY & QUICK PING MODAL
  // =========================================================================
  function initInteractiveControls() {
    const pingModal = document.getElementById('ping-modal');

    document.querySelectorAll('[data-sound="tick"]').forEach((el) => {
      el.addEventListener('click', () => playUiSound('tick'));
    });

    document.querySelectorAll('[data-toggle-sound]').forEach((btn) => {
      btn.addEventListener('click', toggleSound);
    });

    syncSoundUi();

    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailLabel = document.getElementById('copy-email-label');
    let emailCopyTimer = 0;

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        copyText(CONTACT_EMAIL);
        playUiSound('confirm');
        if (copyEmailLabel) {
          copyEmailLabel.textContent = 'COPIED ✓';
          window.clearTimeout(emailCopyTimer);
          emailCopyTimer = window.setTimeout(() => {
            copyEmailLabel.textContent = `COPY EMAIL: ${CONTACT_EMAIL}`;
          }, 2200);
        }
      });
    }

    const pingMessage = document.getElementById('ping-message');
    const pingStatus = document.getElementById('ping-status-label');
    const pingDiscord = document.getElementById('ping-discord-link');
    const pingX = document.getElementById('ping-x-link');
    const pingEmail = document.getElementById('ping-email-link');
    const scopeBtns = Array.from(document.querySelectorAll('[data-scope]'));

    let selectedScope = 'WEB APP / MVP';
    let pingStatusTimer = 0;

    function getFormattedDraft() {
      const trimmed = pingMessage ? pingMessage.value.trim() : '';
      return trimmed
        ? `[${selectedScope}] ${trimmed}`
        : `[${selectedScope}] Hey Aryan, let's build something cool!`;
    }

    function syncMailtoHref() {
      if (!pingEmail) return;
      const trimmed = pingMessage ? pingMessage.value.trim() : '';
      const subject = encodeURIComponent(`Portfolio Ping — ${selectedScope}`);
      const body = encodeURIComponent(
        `Scope: ${selectedScope}\n\n${trimmed || "Hey Aryan, let's build something cool!"}`
      );
      pingEmail.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    }

    function flashPingStatus(msg, durationMs) {
      if (!pingStatus) return;
      pingStatus.textContent = msg;
      window.clearTimeout(pingStatusTimer);
      pingStatusTimer = window.setTimeout(() => {
        pingStatus.textContent = 'DIRECT TO DEHRADUN, IN';
      }, durationMs);
    }

    scopeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        playUiSound('tick');
        selectedScope = btn.getAttribute('data-scope') || 'WEB APP / MVP';
        scopeBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
        syncMailtoHref();
      });
    });

    if (pingMessage) {
      pingMessage.addEventListener('input', syncMailtoHref);
    }

    if (pingDiscord) {
      pingDiscord.addEventListener('click', () => {
        playUiSound('confirm');
        copyText(getFormattedDraft());
        flashPingStatus('COPIED FOR DISCORD DM ✓', 2400);
      });
    }

    if (pingX) {
      pingX.addEventListener('click', () => {
        playUiSound('confirm');
        if (pingMessage && pingMessage.value.trim()) {
          copyText(getFormattedDraft());
        }
        flashPingStatus('OPENING X PROFILE ↗', 2200);
      });
    }

    if (pingEmail) {
      pingEmail.addEventListener('click', () => {
        playUiSound('confirm');
        flashPingStatus('OPENING MAIL CLIENT →', 2200);
      });
    }

    syncMailtoHref();

    function closePingModal() {
      if (pingModal) pingModal.hidden = true;
    }

    function openPingModal() {
      if (pingModal) {
        pingModal.hidden = false;
        if (pingStatus) pingStatus.textContent = 'DIRECT TO DEHRADUN, IN';
        window.setTimeout(() => {
          if (pingMessage) pingMessage.focus();
        }, 40);
      }
    }

    document.querySelectorAll('[data-open-ping]').forEach((btn) => {
      btn.addEventListener('click', openPingModal);
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closePingModal);
    });

    if (pingModal) {
      pingModal.addEventListener('click', (e) => {
        if (e.target === pingModal) closePingModal();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePingModal();
      }
    });
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  bindAudioUnlock();
  initClock();
  const syncMask = initHero();
  const remeasureScroll = initScrollEngine();
  initSmoothAnchors();
  initThawPreview();
  initProofTabs();
  initInteractiveControls();
  initPreloader(() => {
    syncMask();
    remeasureScroll();
  });
})();
