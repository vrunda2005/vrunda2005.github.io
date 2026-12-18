/**
 * Vrunda Patel — Portfolio | 3D & Immersive + Experimental Navigation
 * Spatial 3D Background · Interactive 3D DAG Model · Radial Orbital Nav
 * Spatial Map Drawer (M) · 3D Tilt & Specular Glare · Depth Meter
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     0. Portrait Fallback + Cursor Aurora Spotlight
  ============================================================ */
  const portraitImg = document.getElementById('portrait-img');
  if (portraitImg) {
    portraitImg.addEventListener('error', () => {
      if (!portraitImg.dataset.fallbackTried) {
        portraitImg.dataset.fallbackTried = '1';
        portraitImg.src = 'https://github.com/vrunda2005.png';
      } else {
        portraitImg.style.display = 'none';
        const fb = document.getElementById('portrait-fallback');
        if (fb) fb.style.display = 'flex';
      }
    });
  }

  const aurora = document.getElementById('cursor-aurora');
  if (aurora && window.matchMedia('(hover: hover)').matches) {
    let ax = window.innerWidth * 0.6, ay = window.innerHeight * 0.4;
    let tx = ax, ty = ay;
    window.addEventListener('mousemove', e => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });
    (function moveAurora() {
      ax += (tx - ax) * 0.08;
      ay += (ty - ay) * 0.08;
      aurora.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(moveAurora);
    })();
  }

  /* ============================================================
     0B. One-by-One Opening Hero Quote Deck
  ============================================================ */
  const quoteDeck = document.getElementById('hero-quote-deck');
  if (quoteDeck) {
    const slides = quoteDeck.querySelectorAll('.quote-slide');
    const dots = quoteDeck.querySelectorAll('.quote-dot');
    const counter = document.getElementById('quote-counter');
    let currentQ = 0;

    function showQuote(idx) {
      currentQ = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === currentQ));
      dots.forEach((d, i) => d.classList.toggle('active', i === currentQ));
      if (counter) {
        counter.innerHTML = `${currentQ + 1} of ${slides.length} · Tap for next &rarr;`;
      }
    }

    let quoteTimer = setInterval(() => showQuote(currentQ + 1), 4200);

    quoteDeck.addEventListener('click', e => {
      clearInterval(quoteTimer);
      const dot = e.target.closest('.quote-dot');
      if (dot) {
        showQuote(Number(dot.getAttribute('data-qi')));
      } else {
        showQuote(currentQ + 1);
      }
      quoteTimer = setInterval(() => showQuote(currentQ + 1), 4800);
    });
  }

  /* ============================================================
     1. Background Quotes Parallax & Mouse Drift (#bg-quotes-layer)
  ============================================================ */
  const bgQuotes = document.querySelectorAll('.bg-quote');
  if (bgQuotes.length) {
    let mx = 0, my = 0;
    window.addEventListener('mousemove', e => {
      mx = (e.clientX / window.innerWidth - 0.5) * 18;
      my = (e.clientY / window.innerHeight - 0.5) * 18;
    }, { passive: true });

    function updateBgQuotes() {
      const sy = window.pageYOffset;
      bgQuotes.forEach(q => {
        const spd = parseFloat(q.style.getPropertyValue('--spd')) || 0.10;
        const rot = q.style.getPropertyValue('--rot') || '0deg';
        const px = mx * (spd * 5);
        const py = my * (spd * 5) - (sy * spd * 0.25);
        q.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${rot})`;
      });
    }

    window.addEventListener('scroll', updateBgQuotes, { passive: true });
    window.addEventListener('mousemove', updateBgQuotes, { passive: true });
    updateBgQuotes();
  }


  /* ============================================================
     2. Interactive 3D DAG Prerequisite Graph (#dag-canvas)
  ============================================================ */
  const dagCanvas = document.getElementById('dag-canvas');
  const dagStage  = document.getElementById('dag-stage');
  if (dagCanvas && dagStage) {
    const ctx = dagCanvas.getContext('2d');
    let dW = 0, dH = 0;

    function resizeDag() {
      const rect = dagStage.getBoundingClientRect();
      dW = dagCanvas.width  = rect.width  * (window.devicePixelRatio || 1);
      dH = dagCanvas.height = rect.height * (window.devicePixelRatio || 1);
      ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
    }
    resizeDag();
    window.addEventListener('resize', resizeDag);

    const nodes = [
      { id: 'CS101', x: -1.1, y: -0.4, z:  0.2, gateway: false },
      { id: 'MATH',  x: -1.0, y:  0.5, z: -0.3, gateway: false },
      { id: 'DSA',   x: -0.2, y: -0.1, z:  0.4, gateway: true  },
      { id: 'DBMS',  x:  0.4, y: -0.5, z: -0.3, gateway: true  },
      { id: 'OS',    x:  0.3, y:  0.5, z:  0.3, gateway: false },
      { id: 'AI/ML', x:  1.0, y: -0.2, z:  0.2, gateway: false },
      { id: 'CAP',   x:  1.2, y:  0.4, z: -0.2, gateway: false }
    ];

    const dagEdges = [
      [0,2], [1,2], [2,3], [2,4], [3,5], [4,6], [5,6], [3,6]
    ];

    let rotX = 0.25, rotY = 0.4;
    let dragging = false, lastX = 0, lastY = 0;

    dagStage.addEventListener('pointerdown', e => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', e => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      rotX += (e.clientY - lastY) * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    });

    function renderDag() {
      if (!dragging) rotY += 0.006;

      const w = dagStage.clientWidth;
      const h = dagStage.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const projected = nodes.map(n => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;
        const fov = 3.5;
        const f = fov / (fov + z2);
        return {
          ...n,
          px: w / 2 + x1 * (w * 0.30) * f,
          py: h / 2 + y2 * (h * 0.42) * f,
          f,
          z: z2
        };
      });

      // Draw edges
      dagEdges.forEach(([i, j]) => {
        const a = projected[i], b = projected[j];
        ctx.strokeStyle = (a.gateway || b.gateway) ? 'rgba(180, 83, 9, 0.48)' : 'rgba(15, 118, 110, 0.34)';
        ctx.lineWidth = (a.gateway || b.gateway) ? 1.8 : 1.2;
        ctx.beginPath();
        ctx.moveTo(a.px, a.py);
        ctx.lineTo(b.px, b.py);
        ctx.stroke();
      });

      // Sort by depth and draw nodes
      projected.sort((a, b) => b.z - a.z).forEach(n => {
        const r = (n.gateway ? 9 : 6.5) * n.f;
        ctx.fillStyle = n.gateway ? '#b45309' : '#0f766e';
        ctx.beginPath();
        ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#18181b';
        ctx.font = `600 ${Math.round(10 * n.f)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(n.id, n.px, n.py - r - 5);
      });

      requestAnimationFrame(renderDag);
    }
    requestAnimationFrame(renderDag);
  }


  /* ============================================================
     3. Experimental Navigation: Radial Menu + Spatial Map + Rail
  ============================================================ */
  const radialNav     = document.getElementById('radial-nav');
  const radialTrigger = document.getElementById('radial-trigger');

  if (radialNav && radialTrigger) {
    radialTrigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = radialNav.classList.toggle('open');
      radialTrigger.setAttribute('aria-expanded', open);
    });

    radialNav.querySelectorAll('.radial-item').forEach(item => {
      item.addEventListener('click', () => {
        radialNav.classList.remove('open');
        radialTrigger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', e => {
      if (!radialNav.contains(e.target)) {
        radialNav.classList.remove('open');
        radialTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Spatial Map Drawer
  const drawer      = document.getElementById('spatial-drawer');
  const openMapBtn  = document.getElementById('open-map-btn');
  const closeMapBtn = document.getElementById('close-map-btn');

  function toggleDrawer(force) {
    if (!drawer) return;
    const isOpen = typeof force === 'boolean' ? force : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    drawer.setAttribute('aria-hidden', !isOpen);
  }

  if (openMapBtn)  openMapBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeMapBtn) closeMapBtn.addEventListener('click', () => toggleDrawer(false));

  if (drawer) {
    drawer.addEventListener('click', e => {
      if (e.target === drawer) toggleDrawer(false);
    });
    drawer.querySelectorAll('[data-drawer-link]').forEach(link => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  document.addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleDrawer();
    } else if (e.key === 'Escape') {
      toggleDrawer(false);
      radialNav?.classList.remove('open');
    }
  });


  /* ============================================================
     4. Scroll Progress, Depth Meter & Nonlinear Rail Sync
  ============================================================ */
  const progressBar = document.getElementById('scroll-progress');
  const railNodes   = document.querySelectorAll('.rail-node');
  const radialItems = document.querySelectorAll('.radial-item');
  const sections    = Array.from(document.querySelectorAll('section[id]')).filter(s => s.id !== 'unfold-stage');

  function onScrollUpdate() {
    const scrollY = window.pageYOffset;
    const docH    = Math.max(1, document.documentElement.scrollHeight - document.documentElement.clientHeight);
    const pct     = (scrollY / docH) * 100;

    if (progressBar) progressBar.style.width = `${pct}%`;

    // Determine active section
    let activeIndex = 0;
    const checkY = scrollY + window.innerHeight * 0.35;
    sections.forEach((sec, idx) => {
      if (checkY >= sec.offsetTop) activeIndex = idx;
    });

    const activeId = sections[activeIndex]?.id || 'hero';

    // Scroll-reactive ambient mood shift (Warm Studio Tones — Zero Purple)
    const moods = {
      hero: 'rgba(217, 119, 6, 0.03)',
      'unfold-stage': 'rgba(245, 158, 11, 0.04)',
      about: 'rgba(234, 179, 8, 0.04)',
      experience: 'rgba(15, 118, 110, 0.04)',
      research: 'rgba(14, 165, 233, 0.04)',
      projects: 'rgba(234, 88, 12, 0.035)',
      skills: 'rgba(16, 185, 129, 0.035)',
      achievements: 'rgba(245, 158, 11, 0.04)',
      contact: 'rgba(180, 83, 9, 0.035)'
    };
    document.documentElement.style.setProperty('--mood-tint', moods[activeId] || moods.hero);

    // 3D Scroll-Unfolding Folder Animation
    const unfoldStage = document.getElementById('unfold-stage');
    const unfoldFolder = document.getElementById('unfold-folder');
    if (unfoldStage && unfoldFolder) {
      const rect = unfoldStage.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.9 - rect.top) / (vh * 0.55)));
      const rotX = -55 * (1 - progress);
      const translateY = 30 * (1 - progress);
      const scale = 0.94 + 0.06 * progress;
      const opacity = 0.25 + 0.75 * progress;
      unfoldFolder.style.transform = `rotateX(${rotX.toFixed(2)}deg) translateY(${translateY.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      unfoldFolder.style.opacity = opacity.toFixed(2);
    }

    railNodes.forEach(node => {
      node.classList.toggle('active', node.getAttribute('data-target') === activeId);
    });
    radialItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-target') === activeId);
    });
  }

  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();


  /* ============================================================
     5. 3D Scroll-Triggered Reveals
  ============================================================ */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }


  /* ============================================================
     6. 3D Tilt & Specular Glare (Portrait + Cards)
  ============================================================ */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const portraitCard  = document.getElementById('interactive-card');
  const portraitGlare = document.getElementById('portrait-glare');

  if (portraitCard && canHover) {
    portraitCard.addEventListener('mousemove', e => {
      const r  = portraitCard.getBoundingClientRect();
      const x  = e.clientX - r.left;
      const y  = e.clientY - r.top;
      const rx = ((y - r.height / 2) / (r.height / 2)) * -8;
      const ry = ((x - r.width  / 2) / (r.width  / 2)) *  8;

      portraitCard.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px)`;
      if (portraitGlare) {
        const px = (x / r.width) * 100;
        const py = (y / r.height) * 100;
        portraitGlare.style.background = `radial-gradient(circle at ${px}% ${py}%, rgba(255,255,255,0.42) 0%, transparent 60%)`;
      }
    });

    portraitCard.addEventListener('mouseleave', () => {
      portraitCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  }

  if (canHover) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r  = card.getBoundingClientRect();
        const x  = e.clientX - r.left;
        const y  = e.clientY - r.top;
        const rx = ((y - r.height / 2) / (r.height / 2)) * -3.5;
        const ry = ((x - r.width  / 2) / (r.width  / 2)) *  3.5;
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }


  /* ============================================================
     7. Interactive Project & Research Explorers
  ============================================================ */
  function setupExplorer(btnAttr, panelAttr) {
    const btns   = document.querySelectorAll(`[${btnAttr}]`);
    const panels = document.querySelectorAll(`[${panelAttr}]`);
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.getAttribute(btnAttr);
        btns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active);
        });
        panels.forEach(p => {
          p.classList.toggle('active', p.getAttribute(panelAttr) === idx);
        });
      });
    });
  }

  setupExplorer('data-edu', 'data-edu-panel');
  setupExplorer('data-exp', 'data-exp-panel');
  setupExplorer('data-skill', 'data-skill-panel');
  setupExplorer('data-proj', 'data-proj-panel');

  /* ============================================================
     8. Toast, Copy Email, Contact Form & Back to Top
  ============================================================ */
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function wireCopyEmail(btn, defaultLabel) {
    if (!btn) return;
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText('vrunda12005@gmail.com')
        .then(() => {
          btn.textContent = 'Copied ✓';
          showToast('Email copied to clipboard!');
          setTimeout(() => { btn.textContent = defaultLabel; }, 2000);
        })
        .catch(() => window.prompt('Copy email:', 'vrunda12005@gmail.com'));
    });
  }

  wireCopyEmail(document.getElementById('hero-copy-email'), 'Copy Email');
  wireCopyEmail(document.getElementById('copy-email-btn'), 'Copy');

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name  = document.getElementById('sender-name')?.value.trim() || 'Visitor';
      const email = document.getElementById('sender-email')?.value.trim() || '';
      const msg   = document.getElementById('sender-message')?.value.trim() || '';
      window.location.href = `mailto:vrunda12005@gmail.com?subject=${encodeURIComponent(`Message from ${name} via Portfolio`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`)}`;
      showToast('Opening email client…');
    });
  }

  const backTop = document.getElementById('back-to-top');
  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

});
