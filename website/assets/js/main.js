// Forge Clone - Main Interactions
(function () {
  'use strict';

  // ============================================================
  // THEME TOGGLE
  // ============================================================
  function initTheme() {
    const html = document.documentElement;
    const themeBtn = document.querySelector('header button[aria-label*="theme"]');

    const stored = localStorage.getItem('forge-clone-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = stored === 'dark' || (!stored && prefersDark);

    apply(initialDark);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('forge-clone-theme')) apply(e.matches);
    });

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const next = !html.classList.contains('dark');
        apply(next);
        localStorage.setItem('forge-clone-theme', next ? 'dark' : 'light');
      });
    }

    function apply(isDark) {
      html.classList.toggle('dark', isDark);
      html.style.colorScheme = isDark ? 'dark' : 'light';
      if (themeBtn) {
        themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        themeBtn.setAttribute('aria-pressed', String(isDark));
      }
    }
  }

  // ============================================================
  // STICKY HEADER ON SCROLL
  // ============================================================
  function initStickyHeader() {
    const header = document.querySelector('header');
    if (!header) return;
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrolled = window.scrollY > 8;
        header.classList.toggle('bg-paper/92', scrolled);
        header.classList.toggle('backdrop-blur-[14px]', scrolled);
        header.classList.toggle('border-b-line-soft', scrolled);
        if (scrolled) {
          header.style.boxShadow = '0 1px 3px -2px rgba(0,0,0,0.28)';
        } else {
          header.style.boxShadow = '';
        }
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================================
  // ANNOUNCEMENT BAR - COUNTDOWN & DISMISS
  // ============================================================
  function initAnnouncementBar() {
    const bar = document.querySelector('body > .flex.min-h-screen > div[aria-hidden]');
    if (!bar) return;

    const dismiss = bar.querySelector('button[aria-label="Dismiss"], button[aria-label*="Dismiss"]');
    const bigNums = bar.querySelectorAll('.tabular-nums > span > span.font-semibold');

    // Countdown (reference showed 17d 9h...; run a stable countdown)
    const end = new Date();
    end.setDate(end.getDate() + 17);
    end.setHours(23, 59, 59, 999);

    function tick() {
      const diff = end - Date.now();
      if (diff <= 0) {
        hideBar();
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      if (bigNums.length >= 4) {
        bigNums[0].textContent = String(d).padStart(2, '0');
        bigNums[1].textContent = String(h).padStart(2, '0');
        bigNums[2].textContent = String(m).padStart(2, '0');
        bigNums[3].textContent = String(s).padStart(2, '0');
      }
    }

    function hideBar() {
      bar.style.gridTemplateRows = '0fr';
      bar.style.opacity = '0';
      setTimeout(() => {
        bar.style.display = 'none';
      }, 220);
    }

    tick();
    const timer = setInterval(tick, 1000);

    if (dismiss) {
      dismiss.addEventListener('click', () => {
        clearInterval(timer);
        hideBar();
      });
    }
  }

  // ============================================================
  // COPY COMMAND BUTTON (HERO)
  // ============================================================
  function initCopyCommand() {
    const btn = document.querySelector('button[aria-label^="Copy npx skills add"]');
    if (!btn) return;
    const command = btn.querySelector('span')?.textContent?.trim() || 'npx skills add lokesh12dev/forge-clone -g';

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(command);
        const status = btn.querySelector('[role="status"]') || btn.querySelector('span:last-child');
        if (status) {
          const old = status.textContent;
          status.textContent = 'Copied!';
          setTimeout(() => (status.textContent = old), 1600);
        }
      } catch (err) {
        console.warn('Copy failed', err);
      }
    });
  }

  // ============================================================
  // MOBILE MENU (BURGER)
  // ============================================================
  function initMobileMenu() {
    const burger = document.querySelector('header button[aria-label="Menu"], header button[aria-label*="menu"]');
    if (!burger) return;

    const header = burger.closest('header');
    let panel = header.querySelector('.mobile-nav-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'mobile-nav-panel';
      panel.style.cssText =
        'display:none;position:absolute;top:100%;left:0;right:0;background:var(--paper);border-bottom:1px solid var(--line-soft);padding:16px 24px;flex-direction:column;gap:16px;font-size:15px;';
      header.appendChild(panel);
    }

    const links = [
      ['Quickstart', '#quickstart'],
      ['Developers', '#developers'],
      ['Pricing', '#pricing'],
      ['Support', '#support'],
    ];
    panel.innerHTML = '';
    links.forEach(([label, href]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      a.style.cssText = 'color:var(--ink);text-decoration:none;padding:8px 0;';
      a.addEventListener('click', () => toggle(false));
      panel.appendChild(a);
    });

    // Find nav links to map
    const desktopHrefs = [...document.querySelectorAll('header nav.nav-menu a')].map((a) => a.getAttribute('href'));

    let open = false;
    function toggle(next) {
      open = next !== undefined ? next : !open;
      panel.style.display = open ? 'flex' : 'none';
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    }

    burger.addEventListener('click', () => toggle());

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) toggle(false);
    });
  }

  // ============================================================
  // DEMO VIDEO / TIMELINE / TOKEN INTERACTIONS
  // ============================================================
  function initDemoInteractions() {
    const demo = document.querySelector('.svml-demo');
    if (!demo) return;

    const video = demo.querySelector('video.canonical-demo-video');
    const audioBtn = demo.querySelector('.live-audio-toggle');
    const labels = [...demo.querySelectorAll('.timeline-labels button')];
    const playhead = demo.querySelector('.playhead');
    const tokens = [...demo.querySelectorAll('.semantic-token[data-selection]')];
    const lineRows = [...demo.querySelectorAll('.code-line[data-source-line]')];
    const words = [...demo.querySelectorAll('.script-word')];

    // Segment timing (flex-grow values from reference -> proportional duration)
    const segments = labels.map((label, i) => {
      const grow = parseFloat(label.style.flexGrow) || 1;
      return { token: label.textContent.trim(), grow };
    });
    const totalGrow = segments.reduce((sum, s) => sum + s.grow, 0);
    const duration = video && isFinite(video.duration) && video.duration > 0 ? video.duration : 20.074;
    let acc = 0;
    segments.forEach((s) => {
      s.start = (acc / totalGrow) * duration;
      acc += s.grow;
      s.end = (acc / totalGrow) * duration;
    });

    let active = '@ronaldo';

    // Audio toggle
    if (video && audioBtn) {
      video.muted = true;
      audioBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        audioBtn.setAttribute('aria-label', video.muted ? 'Unmute video' : 'Mute video');
        audioBtn.setAttribute('title', video.muted ? 'Unmute video' : 'Mute video');
        const glyph = audioBtn.querySelector('.audio-glyph');
        if (glyph) {
          glyph.innerHTML = video.muted
            ? '<path d="M8.5 3L5 5.75H3v4.5h2L8.5 13V3Z" fill="currentColor"></path><path d="M11 6.2l3.2 3.6M14.2 6.2L11 9.8" stroke="currentColor" stroke-linecap="round" stroke-width="1.3"></path>'
            : '<path d="M8.5 3L5 5.75H3v4.5h2L8.5 13V3Z" fill="currentColor"></path><path d="M11 5.5a4 4 0 0 1 0 5M12.8 3.7a6.4 6.4 0 0 1 0 8.6" stroke="currentColor" stroke-linecap="round" stroke-width="1.3"></path>';
        }
      });
    }

    // Autoplay demo when visible
    if (video) {
      video.muted = true;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.25 }
      );
      io.observe(video);
    }

    function updateActiveUI(token) {
      labels.forEach((label) => {
        const isCurrent = label.textContent.trim() === token;
        label.classList.toggle('current', isCurrent);
        label.setAttribute('aria-current', isCurrent ? 'true' : 'false');
      });

      const slug = token.replace('@/', '').replace('@', '');
      tokens.forEach((t) => {
        const isActive = t.dataset.selection === slug;
        t.classList.toggle('semantic-active', isActive);
        t.classList.toggle('semantic-depth-0', isActive);
      });

      lineRows.forEach((row) => {
        const has = row.querySelector('.semantic-token[data-selection="' + slug + '"]');
        row.classList.toggle('binding-active', !!has);
      });
    }

    function seekToToken(token) {
      active = token;
      updateActiveUI(token);
      const seg = segments.find((s) => s.token === token);
      if (video && seg) {
        video.currentTime = seg.start + 0.001;
        video.play().catch(() => {});
      }
    }

    labels.forEach((label) => {
      label.addEventListener('click', () => seekToToken(label.textContent.trim()));
    });

    const prevBtn = document.querySelector('button[aria-label="Previous demo"]');
    const nextBtn = document.querySelector('button[aria-label="Next demo"]');
    function stepSegment(dir) {
      if (!segments.length) return;
      const idx = segments.findIndex((s) => s.token === active);
      const nextIdx = ((idx === -1 ? 0 : idx) + dir + segments.length) % segments.length;
      seekToToken(segments[nextIdx].token);
    }
    if (prevBtn) prevBtn.addEventListener('click', () => stepSegment(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepSegment(1));

    tokens.forEach((token) => {
      token.addEventListener('mouseenter', () => updateActiveUI('@' + token.dataset.selection));
      token.addEventListener('mouseleave', () => updateActiveUI(active));
      token.addEventListener('click', () => {
        if (video && token.dataset.selection) {
          const seg = segments.find((s) => s.token === '@' + token.dataset.selection);
          if (seg && !video.paused) {
            video.currentTime = seg.start + 0.001;
          }
          updateActiveUI('@' + token.dataset.selection);
        }
      });
    });

    words.forEach((word) => {
      word.addEventListener('pointerenter', () => {
        const token = word.closest('[data-selection]');
        if (token) updateActiveUI('@' + token.dataset.selection);
      });
    });

    if (video && playhead) {
      video.addEventListener('timeupdate', () => {
        const d = video.duration || duration;
        const progress = d > 0 ? (video.currentTime / d) * 100 : 0;
        playhead.style.transform = 'translate(' + progress + '%, -50%)';

        for (const seg of segments) {
          if (!seg.token) continue;
          if (video.currentTime >= seg.start && video.currentTime < seg.end) {
            if (active !== seg.token) {
              active = seg.token;
              updateActiveUI(seg.token);
            }
            break;
          }
        }
      });

      video.addEventListener('ended', () => {
        video.currentTime = 0;
        video.play().catch(() => {});
      });
    }

    updateActiveUI(active);
  }

  // ============================================================
  // FANOUT / CONVEYOR ANIMATION (exact port of reference logic)
  // ============================================================
  function initFanoutConveyor() {
    const fanout = document.querySelector('.fanout_fanout__2C3IL');
    if (!fanout) return;
    const host = fanout.querySelector('.conveyor_host__kglxi');
    if (!host) return;

    const m = {
      width: 2900,
      height: 1631,
      phone: { bottom: 1332, w: 272, h: 472, screen: { x: 7, y: 7, w: 258, h: 458, r: 21 } },
      pillarX: [690, 920],
      cutL: 695,
      cutR: 887,
      belt: {
        left: { x0: 145, x1: 694, top: [1324.048583984375, 1286], bot: [1338.86865234375, 1338.0103759765625] },
        right: { x0: 887, x1: 1922, top: [1286, 1304.9547119140625], bot: [1338.9854736328125, 1357.59423828125] },
      },
      mouth: [
        { x0: 1936, x1: 2190, cx: 2063, yLip: 1145, yTop: 1134, yBot: 1289, floor: 1434 },
        { x0: 2268, x1: 2478, cx: 2373, yLip: 1173, yTop: 1164, yBot: 1289, floor: 1473 },
        { x0: 2545, x1: 2770, cx: 2657.5, yLip: 1204, yTop: 1163, yBot: 1289, floor: 1516 },
      ],
      joint: {
        L: { elbow: [257.0242778119238, 454.32114320835893], wrist: [438.4953405017921, 599.1935483870968], tip: [440.91747572815535, 791], shoulder: [55, 175] },
        R: { elbow: [2521.670977443609, 439.17323308270676], wrist: [2324.646611779607, 586.692843571881], tip: [2326.8903394255876, 789], shoulder: [2703, 237] },
      },
      frames: {
        'armL-base': { x: 0, y: 98, w: 309, h: 403 },
        'armL-fore': { x: 209, y: 392, w: 313, h: 259 },
        'armL-grip': { x: 389, y: 615, w: 181, h: 181 },
        'armR-base': { x: 2473, y: 0, w: 426, h: 486 },
        'armR-fore': { x: 2240, y: 376, w: 333, h: 261 },
        'armR-grip': { x: 2190, y: 602, w: 184, h: 193 },
        phone: { x: 0, y: 0, w: 272, h: 472 },
        pillar: { x: 692, y: 835, w: 194, h: 601 },
        box1: { x: 1936, y: 1134, w: 255, h: 326 },
        box2: { x: 2268, y: 1164, w: 211, h: 336 },
        box3: { x: 2545, y: 1157, w: 226, h: 372 },
        plate: { x: 0, y: 0, w: 2900, h: 1631 },
        'belt-left': { x: 187, y: 1287, w: 466, h: 51 },
        'belt-right': { x: 929, y: 1286, w: 952, h: 52 },
      },
    };

    const rad = 180 / Math.PI;
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const clamp01 = (v) => Math.max(0, Math.min(1, v));
    const progress = (v, a, b) => clamp01((v - a) / (b - a));
    const smooth = (v) => v * v * (3 - 2 * v);
    const lerp = (a, b, t) => a + (b - a) * t;
    const smoothProgress = (v, range) => smooth(progress(v, range[0], range[1]));

    // ------- joint setup -------
    function makeJoint(side) {
      const j = m.joint[side];
      const f = m.frames['arm' + side + '-grip'];
      const gripCenter = [f.x + f.w / 2, f.y + f.h / 2];
      return {
        L2: dist(j.elbow, j.wrist),
        L3: dist(j.wrist, gripCenter),
        a2: Math.atan2(j.wrist[1] - j.elbow[1], j.wrist[0] - j.elbow[0]),
        a3: Math.atan2(gripCenter[1] - j.wrist[1], gripCenter[0] - j.wrist[0]),
        ex0: j.elbow[0],
        ey0: j.elbow[1],
        wx0: j.wrist[0],
        wy0: j.wrist[1],
        eoff: j.elbow[0] - j.shoulder[0],
        gcx: gripCenter[0],
        gcy: gripCenter[1],
        dgx: gripCenter[0] - j.wrist[0],
        dgy: gripCenter[1] - j.wrist[1],
        side: Math.sign(j.elbow[0] - j.wrist[0]),
        dxMin: side === 'R' ? -980 : -700,
        dxMax: 380 * (side === 'R'),
        lead: side === 'R' ? 90 : -90,
        flip: side === 'R' ? 1 : -1,
      };
    }
    const JOINT = { L: makeJoint('L'), R: makeJoint('R') };

    // ------- timing constants -------
    const V_PHONE = 387;
    const B_CYCLES = Math.ceil(451 / 360);
    const W_BELT = 921 / 288;
    const Y_BELT = 841 / 288;
    const beltX = (e) => 791 + Y_BELT * e + 80 * (1 - Math.exp(-e / 30));
    const K_SLAT = 921 / 16;
    const J_SLAT = (921 / 16) * 6 / 144;
    const R_REST = 1332 - m.phone.h - 74; // 786
    const round120 = (a, b) => [Math.round(120 * a), Math.round(120 * b)];
    const PHASES = {
      reach: round120(0, 0.089),
      aim: round120(0.089, 0.167),
      close: round120(0.167, 0.244),
      lift: round120(0.244, 0.367),
      swing: round120(0.244, 0.578),
      open: round120(0.578, 0.644),
      fall: round120(0.644, 0.822),
      back: round120(0.822, 1),
    };
    const ARM_FALL = [77, 120];
    const MOUTH_END = 1712;
    const DOWN_START = 320;
    const BELT_PHASES = {
      up: [9, 40],
      idle: [40, 120],
      out: [120, 216],
      grab: [216, 256],
      back: [256, 320],
      down: [320, 360],
    };
    const IDLE_BOB = [56, 96];
    const BELT_STOP = 349;
    const PHONE_W = m.frames.phone;
    const GROUPS = ['A', 'B', 'C'];
    const FIRST_CYCLE_END = 152 + 360 * B_CYCLES;
    const LOOP_LENGTH = 1080;
    const START_FRAME = 872 + BELT_PHASES.down[0];
    const SLOT_COUNT = 3 * m.mouth.length; // wait, the source loops `o - Z` with three positions of 3
    const Z_OFFSET = Math.ceil((424 + V_PHONE) / 360);

    function wrapFrame(e) {
      return e < FIRST_CYCLE_END ? e : FIRST_CYCLE_END + ((e - FIRST_CYCLE_END) % LOOP_LENGTH);
    }

    // ------- arm IK -------
    function armIK(side, targetX, targetY, open) {
      const j = JOINT[side];
      const n = targetX - j.dgx;
      const i = targetY - j.dgy;
      const o = Math.sqrt(Math.max(j.L2 * j.L2 - (i - j.ey0) ** 2, 1));
      const dx = Math.max(j.dxMin, Math.min(j.dxMax, n - j.ex0 + j.side * o));

      const elbowX = j.ex0 + dx;
      const elbowY = j.ey0;
      let ox = targetX - elbowX;
      let oy = targetY - elbowY;
      let c = Math.hypot(ox, oy);
      const dMax = j.L2 + j.L3 - 0.5;
      const dMin = Math.abs(j.L2 - j.L3) + 0.5;
      if (c > dMax) {
        const f = dMax / c;
        ox *= f;
        oy *= f;
        c = dMax;
      }
      if (c < dMin) {
        const f = dMin / c;
        ox *= f;
        oy *= f;
        c = dMin;
      }
      const h = (j.L2 * j.L2 - j.L3 * j.L3 + c * c) / (2 * c);
      const p = Math.sqrt(Math.max(j.L2 * j.L2 - h * h, 0));
      const mx = ox / c;
      const my = oy / c;
      const wx = elbowX + h * mx - j.flip * p * my;
      const wy = elbowY + h * my + j.flip * p * mx;

      const wrist = m.joint[side].wrist;
      return {
        dx,
        rot2: (Math.atan2(wy - elbowY, wx - elbowX) - j.a2) * rad,
        rot3: (Math.atan2(targetY - wy, targetX - wx) - j.a3) * rad,
        gx: wx - wrist[0],
        gy: wy - wrist[1],
        open,
      };
    }

    // ------- grab arc -------
    function grabArc(n, box, noMouth) {
      let tx, ty, open;
      if (n < PHASES.close[1]) {
        tx = beltX(288 + n);
        ty = lerp(R_REST - 46, R_REST, smoothProgress(n, PHASES.reach));
        open = 1 - smooth(progress(n, PHASES.close[0], PHASES.close[1]));
      } else if (n < PHASES.swing[1]) {
        tx = lerp(beltX(288 + PHASES.close[1]), box.cx, smoothProgress(n, PHASES.swing));
        ty = lerp(R_REST, 400, smoothProgress(n, PHASES.lift));
        open = 0;
      } else if (n < PHASES.fall[1]) {
        tx = noMouth ? box.cx : lerp(box.cx, MOUTH_END, smoothProgress(n, ARM_FALL));
        ty = 400;
        open = smooth(progress(n, PHASES.open[0], PHASES.open[1]));
      } else {
        tx = noMouth ? box.cx : lerp(box.cx, MOUTH_END, smoothProgress(n, ARM_FALL));
        ty = lerp(400, R_REST - 46, smoothProgress(n, PHASES.back));
        open = 1;
      }
      return { tx, ty, open, box, q: n, live: true };
    }

    // ------- output phone placement -------
    function outputPhone(index, group, age) {
      const clip = 'out' + GROUPS[group] + '-' + (index + 1);
      const mouth = m.mouth[index];
      const n = age - 288;

      if (n < PHASES.close[1]) {
        const x = beltX(age);
        const scale = 0.67 + (1 - 0.67) * smooth(progress(x, 791, 921));
        return {
          clip,
          cx: x,
          top: 1332 - PHONE_W.h,
          scale,
          opacity: 1,
          clipL: m.cutR,
          shadow: { cx: x, k: scale, clipL: m.cutR },
          videoAge: age,
        };
      }

      const arc = grabArc(n, mouth);
      const top = arc.ty + 74;

      if (n < PHASES.fall[0]) {
        return { clip, cx: arc.tx, top, scale: 1, opacity: 1, videoAge: age };
      }

      const clipBelow = mouth.floor - 6;
      const c = progress(n, PHASES.fall[0], PHASES.fall[1]);
      const scale = 1 - (1 - 0.7) * c;
      const y = lerp(top, arc.box.yLip - PHONE_W.h * (1 - 0.7), c * c);
      return {
        clip,
        cx: mouth.cx,
        top: y,
        scale,
        opacity: 1 - smooth(progress(c, 0.42, 1)),
        clipBelow,
        videoAge: age,
      };
    }

    // ------- right-arm idle target -------
    function rightArmTarget(age) {
      const cycle = Math.floor(age / 360);
      let last = -Infinity;
      let next = Infinity;
      let mouthIndex = 2;
      const startCycle = Math.max(0, cycle - Math.ceil(832 / 360));

      for (let t = startCycle; t <= cycle + 1; t++) {
        for (let r = 0; r < 3; r++) {
          const spawn = 360 * t + 184 + 120 * r + 288;
          if (age >= spawn && age < spawn + 120) {
            return grabArc(age - spawn, m.mouth[r], false);
          }
          if (spawn + 120 <= age && spawn + 120 > last) {
            last = spawn + 120;
            mouthIndex = r;
          }
          if (spawn > age) next = Math.min(next, spawn);
        }
      }

      const hasLast = Number.isFinite(last);
      const from = hasLast ? last : -152;
      const mouthX = hasLast ? m.mouth[mouthIndex].cx : MOUTH_END;
      const span = next - from;
      const rawT = span > 0 && Number.isFinite(span) ? (age - from) / span : 0;
      const t = clamp01(rawT);

      const bump1 = ((e, width = 0.22) => {
        const r = (e - 0.3) / width;
        if (r <= 0 || r >= 1) return 0;
        if (r < 0.18) return smooth(r / 0.18);
        if (r < 0.44) return 1;
        return 1 - smooth((r - 0.44) / 0.56);
      })(t);
      const bump2 = ((e, width = 0.3) => {
        const r = (e - 0.66) / width;
        if (r <= 0 || r >= 1) return 0;
        return Math.sin(Math.PI * r) ** 2;
      })(t);

      return {
        tx: lerp(mouthX, MOUTH_END, smooth(progress(t, 0, 0.32))) - 52 * bump1,
        ty: R_REST - 46 + 11 * bump2,
        open: 0,
        box: m.mouth[0],
        q: -1,
        live: false,
      };
    }

    // ------- main frame generator -------
    function frameState(frame) {
      let armLX, armLY;
      const age = frame - 152;
      const warming = age < 0;
      const warmT = clamp01(frame / 152);
      const cyclePhase = warming ? 360 : (((age % 360) + 360) % 360);
      const cycle = Math.floor(age / 360);
      const group = ((Math.max(0, cycle) % 3) + 3) % 3;
      const nextGroup = (((Math.max(0, cycle + 1) % 3) + 3) % 3);

      if (warming) {
        armLX = lerp(-150, K_SLAT * 0 - K_SLAT * 0 + (791 - (921 / 16) * 6), smooth(progress(warmT, 0, 0.74)));
        armLY = lerp(600, 720, smooth(progress(warmT, 0.52, 0.94)));
      } else if (cyclePhase < BELT_PHASES.up[1]) {
        armLX = 791 - (921 / 16) * 6;
        armLY = lerp(720, 600, smoothProgress(cyclePhase, BELT_PHASES.up));
      } else if (cyclePhase < BELT_PHASES.idle[1]) {
        armLX = 791 - (921 / 16) * 6;
        armLY = 600 + Math.sin(Math.PI * progress(cyclePhase, IDLE_BOB[0], IDLE_BOB[1])) ** 2 * 10;
      } else if (cyclePhase < BELT_PHASES.grab[1]) {
        armLX = lerp(791 - (921 / 16) * 6, -150, smoothProgress(cyclePhase, BELT_PHASES.out));
        armLY = 600;
      } else if (cyclePhase < BELT_PHASES.back[1]) {
        armLX = lerp(-150, 791 - (921 / 16) * 6, smoothProgress(cyclePhase, BELT_PHASES.back));
        armLY = 600;
      } else {
        armLX = 791 - (921 / 16) * 6;
        armLY = lerp(600, 720, smoothProgress(cyclePhase, [BELT_PHASES.down[0], BELT_STOP]));
      }

      const spawnAge = (c) => (c < 0 ? 0 : 152 + 360 * c + BELT_PHASES.grab[0]);
      const phones = [];
      const slatX = 791 - (921 / 16) * 6 + J_SLAT * cyclePhase;

      if (age >= 0 && cyclePhase < 144) {
        const scale = 1 - (1 - 0.67) * smooth(progress(slatX, 661, 791));
        phones.push({
          clip: 'src' + GROUPS[group] + '-0',
          cx: slatX,
          top: 1332 - PHONE_W.h,
          scale,
          opacity: 1,
          clipR: m.cutL,
          shadow: { cx: slatX, k: scale, clipR: m.cutL },
          videoAge: frame - spawnAge(cycle - 1),
        });
      }

      for (let t = cycle - Z_OFFSET; t <= cycle + 1; t++) {
        if (t < 0) continue;
        const g = ((t % 3) + 3) % 3;
        for (let idx = 0; idx < 3; idx++) {
          const spawn = 152 + 360 * t + 184 + 120 * idx;
          if (frame < spawn || frame >= spawn + V_PHONE) continue;
          phones.push(outputPhone(idx, g, frame - spawn));
        }
      }

      const dropped = warming ? warmT >= 0.94 : cyclePhase >= BELT_STOP;
      if (warming || cyclePhase >= BELT_PHASES.grab[0]) {
        phones.push({
          clip: 'src' + GROUPS[nextGroup] + '-0',
          cx: armLX,
          top: dropped
            ? lerp(794, 1332 - PHONE_W.h, progress(cyclePhase, BELT_STOP, 360) ** 2)
            : armLY + 74,
          scale: 1,
          opacity: progress(cyclePhase, BELT_PHASES.grab[0], BELT_PHASES.grab[1]),
          videoAge: frame - spawnAge(cycle),
        });
      }

      const rightTarget = rightArmTarget(age);

      return {
        slatLeft: (J_SLAT * frame) % K_SLAT,
        slatRight: (W_BELT * frame) % K_SLAT,
        phones,
        armL: armIK('L', armLX, armLY, 0),
        armR: armIK('R', rightTarget.tx, rightTarget.ty, rightTarget.open),
      };
    }

    // ------- DOM wiring -------
    const lookup = (name) => host.querySelector('[data-n="' + name + '"]');
    const slotNames = ['srcA-0', 'outA-1', 'outA-2', 'outA-3', 'srcB-0', 'outB-1', 'outB-2', 'outB-3', 'srcC-0', 'outC-1', 'outC-2', 'outC-3'];
    const slotIndex = new Map(slotNames.map((name, i) => [name, i]));

    const slatLeft = lookup('slat-left');
    const slatRight = lookup('slat-right');
    const armEls = {
      L: { base: lookup('arm-Lbase'), fore: lookup('arm-Lfore'), grip: lookup('arm-Lgrip') },
      R: { base: lookup('arm-Rbase'), fore: lookup('arm-Rfore'), grip: lookup('arm-Rgrip') },
    };

    const slots = slotNames.map((name) => {
      const root = lookup('phone-' + name);
      const shadow = lookup('shadow-' + name);
      const video = lookup('video-' + name);
      const canvas = lookup('canvas-' + name);
      if (!root || !shadow || !video || !canvas) return null;
      return { root, shadow, video, canvas, ctx: canvas.getContext('2d') };
    });

    if (slots.some((s) => !s) || !slatLeft || !slatRight || !armEls.L.base || !armEls.R.base) {
      console.warn('conveyor: incomplete markup');
      return;
    }

    // -- scale --
    function updateScale() {
      const k = host.clientWidth / m.width;
      if (k > 0) host.style.setProperty('--conveyor-k', String(k));
    }
    updateScale();
    const resizeObserver = new ResizeObserver(updateScale);
    resizeObserver.observe(host);

    // -- per-slot render --
    const phoneW = PHONE_W.w;
    const phoneH = PHONE_W.h;
    const visibleNow = new Uint8Array(slotNames.length);
    const wasVisible = new Uint8Array(slotNames.length);
    // The extracted markup carries the reference's last-rendered inline styles.
    // Treat every slot as previously visible so the first paint clears the stale
    // phones that are not part of the starting frame.
    wasVisible.fill(1);

    function hideSlot(slot) {
      slot.root.style.visibility = 'hidden';
      slot.shadow.style.visibility = 'hidden';
      if (!slot.video.paused) slot.video.pause();
    }

    function isBuffered(video, time) {
      const b = video.buffered;
      for (let i = 0; i < b.length; i++) {
        if (time >= b.start(i) && time <= b.end(i)) return true;
      }
      return false;
    }

    function placeSlot(slot, state, animate) {
      const root = slot.root;
      const screenX = (x) => phoneW / 2 + (x - state.cx) / state.scale;
      const clipBottom =
        state.clipBelow == null
          ? 0
          : Math.max(0, phoneH - (state.clipBelow - state.top - phoneH * (1 - state.scale)) / state.scale);
      const clipRight = state.clipR == null ? 0 : Math.max(0, phoneW - screenX(state.clipR));
      const clipLeft = state.clipL == null ? 0 : Math.max(0, screenX(state.clipL));

      root.style.transform =
        'translate(' + (state.cx - phoneW / 2) + 'px, ' + state.top + 'px) scale(' + state.scale + ')';
      root.style.opacity = String(state.opacity);
      root.style.clipPath =
        clipBottom || clipRight || clipLeft
          ? 'inset(0px ' + clipRight + 'px ' + clipBottom + 'px ' + clipLeft + 'px)'
          : 'none';
      root.style.visibility = 'visible';

      const shadow = slot.shadow;
      const sh = state.shadow;
      if (sh) {
        const left = sh.cx - phoneW / 2 - 14;
        const width = phoneW + 28;
        const rightClip = sh.clipR == null ? 0 : Math.max(0, left + width - sh.clipR);
        const leftClip = sh.clipL == null ? 0 : Math.max(0, sh.clipL - left);
        if (leftClip + rightClip >= width) {
          shadow.style.visibility = 'hidden';
        } else {
          shadow.style.transform = 'translate(' + left + 'px, 1306px)';
          shadow.style.opacity = String(sh.k);
          shadow.style.clipPath =
            leftClip || rightClip ? 'inset(0px ' + rightClip + 'px 0px ' + leftClip + 'px)' : 'none';
          shadow.style.visibility = 'visible';
        }
      } else {
        shadow.style.visibility = 'hidden';
      }

      if (animate) {
        const video = slot.video;
        if (video.src) {
          const age = Math.max(0, state.videoAge) / 60;
          if (video.paused) {
            if (isBuffered(video, age)) video.currentTime = age;
            video.play().catch(() => {});
          } else if (Math.abs(video.currentTime - age) > 0.5 && isBuffered(video, age)) {
            video.currentTime = age;
          }
        }
        const v = slot.video;
        const canvas = slot.canvas;
        const ctx = slot.ctx;
        if (v.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          const w = v.videoWidth;
          const h = v.videoHeight;
          if (w && h) {
            if (canvas.width !== w || canvas.height !== h) {
              canvas.width = w;
              canvas.height = h;
            }
            ctx.drawImage(v, 0, 0);
          }
        }
      }
    }

    function placeArm(side, state) {
      const els = armEls[side];
      els.base.style.transform = 'translateX(' + state.dx + 'px)';
      els.fore.style.transform = 'translateX(' + state.dx + 'px) rotate(' + state.rot2 + 'deg)';
      els.grip.style.transform =
        'translate(' + state.gx + 'px, ' + state.gy + 'px) rotate(' + state.rot3 + 'deg) scaleX(' + (1 + 0.2 * state.open) + ')';
    }

    function render(frame, animate) {
      let state;
      try {
        state = frameState(frame);
      } catch (err) {
        console.error('conveyor: render failed', err);
        return;
      }

      host.dataset.frame = String(Math.floor(frame));
      slatLeft.style.transform = 'translateX(' + state.slatLeft + 'px)';
      slatRight.style.transform = 'translateX(' + state.slatRight + 'px)';
      placeArm('L', state.armL);
      placeArm('R', state.armR);

      visibleNow.fill(0);
      for (const phone of state.phones) {
        const idx = slotIndex.get(phone.clip);
        if (idx === undefined) continue;
        visibleNow[idx] = 1;
        placeSlot(slots[idx], phone, animate);
      }
      for (let i = 0; i < visibleNow.length; i++) {
        if (!visibleNow[i] && wasVisible[i]) hideSlot(slots[i]);
      }
      wasVisible.set(visibleNow);
    }

    // initial paint (with animate=true so videos play and canvases draw immediately)
    render(START_FRAME, true);

    // Debug/testing hook: pin an exact frame and inspect the generated state.
    let pinnedFrame = null;
    window.__fcConveyor = {
      freeze(frame) {
        pinnedFrame = frame;
        render(frame, false);
        return frameState(frame);
      },
      unfreeze() {
        pinnedFrame = null;
      },
      state: (frame) => frameState(frame),
      startFrame: START_FRAME,
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      // static frame, no loop
      return;
    }

    // -- animation loop --
    let raf = 0;
    let startTime = 0;
    let elapsedFrames = 0;
    let playing = false;
    const media = { onScreen: true, tabOpen: !document.hidden };

    function loop() {
      raf = requestAnimationFrame(loop);
      if (pinnedFrame !== null) return;
      elapsedFrames = Math.max(0, (performance.now() - startTime) * 60 / 1000);
      render(wrapFrame(START_FRAME + elapsedFrames), true);
    }

    function updatePlayback(shouldPlay) {
      if (shouldPlay === playing) return;
      playing = shouldPlay;
      if (shouldPlay) {
        startTime = performance.now() - elapsedFrames * 1000 / 60;
        raf = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        for (const slot of slots) if (!slot.video.paused) slot.video.pause();
      }
    }

    const startLoop = () => {
      updatePlayback(media.onScreen && media.tabOpen);
    };

    // Start after idle, like the reference
    const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 0));
    idle(startLoop, { timeout: 900 });

    const io = new IntersectionObserver(
      (entries) => {
        media.onScreen = entries.some((e) => e.isIntersecting);
        updatePlayback(media.onScreen && media.tabOpen);
      },
      { rootMargin: '200px' }
    );
    io.observe(host);

    document.addEventListener('visibilitychange', () => {
      media.tabOpen = !document.hidden;
      updatePlayback(media.onScreen && media.tabOpen);
    });
  }

  // ============================================================
  // COMPARISON SCROLL INDICATORS
  // ============================================================
  function initCompareScroll() {
    const scroller = document.querySelector('.compare_scroller__B5IH2');
    if (!scroller) return;
    scroller.setAttribute('tabindex', '0');

    scroller.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        scroller.scrollBy({ left: -180, behavior: 'smooth' });
        e.preventDefault();
      } else if (e.key === 'ArrowRight') {
        scroller.scrollBy({ left: 180, behavior: 'smooth' });
        e.preventDefault();
      }
    });
  }

  // ============================================================
  // FOOTER LINK HANDLING (prevent 404s)
  // ============================================================
  function initFooterLinks() {
    document.querySelectorAll('a[data-original-href]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const label = link.textContent.trim();
        showToast(label + ' — coming soon to Forge Clone');
      });
    });
  }

  function showToast(message) {
    const old = document.getElementById('fc-toast');
    if (old) old.remove();
    const toast = document.createElement('div');
    toast.id = 'fc-toast';
    toast.textContent = message;
    toast.style.cssText =
      'position:fixed;left:50%;bottom:28px;transform:translateX(-50%) translateY(8px);background:var(--ink);color:var(--paper);padding:12px 18px;border-radius:10px;font-size:14px;line-height:1.3;box-shadow:0 8px 30px rgba(0,0,0,.28);z-index:9999;opacity:0;transition:opacity .2s,transform .2s;';
    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(8px)';
      setTimeout(() => toast.remove(), 250);
    }, 2400);
  }

  // ============================================================
  // SMOOTH SCROLL FOR LOCAL ANCHORS
  // ============================================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const header = document.querySelector('header');
        const offset = (header?.offsetHeight || 64) + 24;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  // ============================================================
  // SCROLL REVEAL ANIMATIONS
  // ============================================================
  function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = [...document.querySelectorAll('.animate-hy-lift')];
    if (!items.length || !('IntersectionObserver' in window)) return;

    const vh = window.innerHeight || 800;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.style.animation = 'none';
            void el.offsetWidth;
            el.style.animation = '';
            el.style.opacity = '';
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > vh) {
        el.style.opacity = '0';
        io.observe(el);
      }
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  function boot() {
    initTheme();
    initStickyHeader();
    initAnnouncementBar();
    initCopyCommand();
    initMobileMenu();
    initDemoInteractions();
    initFanoutConveyor();
    initCompareScroll();
    initFooterLinks();
    initSmoothScroll();
    initScrollReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
