/* ============================================================
   Portfolio interactions
   ============================================================ */
(function () {
  "use strict";
  const D = window.PORTFOLIO || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------- Render dynamic content -------------------- */
  function renderSkills() {
    const grid = $("#skillsGrid");
    if (!grid || !D.skills) return;
    grid.innerHTML = D.skills
      .map(
        (s) => `
      <article class="skill-card reveal" data-cat="${s.id}" data-cursor="hover" style="--cat:${s.color}">
        <div class="skill-card__icon">${s.icon}</div>
        <h3 class="skill-card__title">${s.title}</h3>
        <div class="skill-card__tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </article>`
      )
      .join("");
  }

  /* -------------------- Skills: filters, view toggle, constellation -------------------- */
  function skillsInteractive() {
    if (!D.skills) return;
    const filtersEl = $("#skillsFilters");
    const grid = $("#skillsGrid");
    const stage = $("#skillsMap");
    let activeCat = "all";

    // Filter pills (All + one per category)
    if (filtersEl) {
      const pills = [
        `<button class="skills__pill skills__pill--all is-active" data-cat="all" data-cursor="hover" role="tab" aria-selected="true">All</button>`,
        ...D.skills.map(
          (s) =>
            `<button class="skills__pill" data-cat="${s.id}" data-cursor="hover" role="tab" aria-selected="false" style="--pill-color: rgb(${s.color}); --pill-rgb: ${s.color}"><span class="skills__pill-dot"></span>${s.short || s.title}</button>`
        ),
      ];
      filtersEl.innerHTML = pills.join("");
    }

    function applyFilter(cat) {
      activeCat = cat;
      $$(".skills__pill", filtersEl).forEach((p) => {
        const on = p.dataset.cat === cat;
        p.classList.toggle("is-active", on);
        p.setAttribute("aria-selected", on);
      });
      $$(".skill-card", grid).forEach((c) => {
        c.classList.toggle("is-filtered", cat !== "all" && c.dataset.cat !== cat);
      });
      if (constellation) constellation.setFilter(cat);
    }

    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const pill = e.target.closest(".skills__pill");
        if (pill) applyFilter(pill.dataset.cat);
      });
    }

    // View toggle
    const isSmall = window.matchMedia("(max-width: 760px)").matches;
    function setView(view) {
      const map = view === "map" && !isSmall;
      stage.hidden = !map;
      grid.hidden = map;
      $$(".skills__view-btn").forEach((b) => b.classList.toggle("is-active", b.dataset.view === view));
    }
    $$(".skills__view-btn").forEach((b) =>
      b.addEventListener("click", () => setView(b.dataset.view))
    );

    // Build constellation (desktop only)
    const constellation = isSmall || prefersReduced ? null : buildConstellation();
    setView(isSmall ? "grid" : "map");
  }

  function buildConstellation() {
    const canvas = $("#skillsCanvas");
    const tip = $("#skillsTooltip");
    const stage = $("#skillsMap");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    let w, h, raf, nodes = [], hovered = null, filter = "all", dragging = null;
    const mouse = { x: -999, y: -999 };

    // Flatten skills into nodes
    D.skills.forEach((s) => {
      s.tags.forEach((t) => {
        nodes.push({ label: t.length > 22 ? t.slice(0, 20) + "…" : t, full: t, cat: s.id, catTitle: s.title, color: s.color });
      });
    });

    function layout() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Cluster nodes by category around category centers on a ring
      const cats = D.skills.map((s) => s.id);
      const centers = {};
      cats.forEach((id, i) => {
        const ang = (i / cats.length) * Math.PI * 2 - Math.PI / 2;
        const rad = Math.min(w, h) * 0.31;
        centers[id] = { x: w / 2 + Math.cos(ang) * rad, y: h / 2 + Math.sin(ang) * rad };
      });
      nodes.forEach((n) => {
        if (n.x === undefined) {
          const c = centers[n.cat];
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * 58 + 14;
          n.x = c.x + Math.cos(a) * r;
          n.y = c.y + Math.sin(a) * r;
          n.vx = (Math.random() - 0.5) * 0.25;
          n.vy = (Math.random() - 0.5) * 0.25;
          n.r = 3.4;
          n.home = c;
        } else {
          n.home = centers[n.cat];
        }
      });
    }

    function step() {
      ctx.clearRect(0, 0, w, h);
      // Links within same category
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const dim = filter !== "all" && n.cat !== filter;
        // gentle pull toward home cluster + drift
        n.vx += (n.home.x - n.x) * 0.0009;
        n.vy += (n.home.y - n.y) * 0.0009;
        n.vx *= 0.96; n.vy *= 0.96;
        if (n !== dragging) { n.x += n.vx; n.y += n.vy; }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          if (m.cat !== n.cat) continue;
          const dx = n.x - m.x, dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            const a = (1 - dist / 120) * (dim ? 0.04 : 0.22);
            ctx.strokeStyle = `rgba(${n.color},${a})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
      }
      // Nodes + labels
      ctx.font = "11px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      nodes.forEach((n) => {
        const dim = filter !== "all" && n.cat !== filter;
        const isHover = n === hovered;
        const baseA = dim ? 0.18 : 1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, isHover ? n.r + 2.5 : n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.color},${baseA})`;
        ctx.fill();
        if (isHover) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${n.color},0.5)`;
          ctx.lineWidth = 1.5; ctx.stroke();
        }
        if (!dim) {
          ctx.fillStyle = isHover ? "rgba(238,241,255,1)" : "rgba(170,177,214,0.62)";
          ctx.fillText(n.label, n.x, n.y - 10);
        }
      });
      raf = requestAnimationFrame(step);
    }

    function pick(x, y) {
      let best = null, bd = 16;
      for (const n of nodes) {
        if (filter !== "all" && n.cat !== filter) continue;
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bd) { bd = d; best = n; }
      }
      return best;
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
      if (dragging) { dragging.x = mouse.x; dragging.y = mouse.y; dragging.vx = dragging.vy = 0; }
      hovered = pick(mouse.x, mouse.y);
      canvas.style.cursor = hovered ? "grab" : "default";
      if (hovered) {
        tip.innerHTML = `<strong>${hovered.full}</strong><span>${hovered.catTitle}</span>`;
        tip.style.left = Math.min(mouse.x + 16, r.width - 250) + "px";
        tip.style.top = Math.max(mouse.y - 10, 8) + "px";
        tip.classList.add("is-visible");
      } else {
        tip.classList.remove("is-visible");
      }
    }

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mousedown", (e) => {
      const r = canvas.getBoundingClientRect();
      const n = pick(e.clientX - r.left, e.clientY - r.top);
      if (n) { dragging = n; canvas.style.cursor = "grabbing"; }
    });
    window.addEventListener("mouseup", () => { dragging = null; });
    canvas.addEventListener("mouseleave", () => { hovered = null; tip.classList.remove("is-visible"); });

    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); layout(); step(); });
    // Wait until the stage is visible (has dimensions) before laying out
    const start = () => {
      if (canvas.clientWidth === 0) { requestAnimationFrame(start); return; }
      layout(); step(); ro.observe(stage);
    };
    requestAnimationFrame(start);

    return { setFilter: (c) => { filter = c; } };
  }

  function renderExperience() {
    const wrap = $("#timeline");
    if (!wrap || !D.experience) return;
    wrap.innerHTML = D.experience
      .map((e, i) => {
        const meta = [e.client, e.period].filter(Boolean).map((m) => `<span>${m}</span>`).join("");
        return `
      <div class="exp-item reveal${i === 0 ? " is-open" : ""}">
        <div class="exp-card">
          <div class="exp-header" data-cursor="hover" role="button" tabindex="0" aria-expanded="${i === 0}">
            <div class="exp-header__text">
              <h3>${e.title}</h3>
              <p class="exp-header__project">${e.project}</p>
              <div class="exp-header__meta">${meta}</div>
            </div>
            <div class="exp-toggle" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </div>
          </div>
          <div class="exp-body">
            <div class="exp-body__inner">
              <p class="exp-summary">${e.summary}</p>
              <ul class="exp-points">${e.points.map((p) => `<li>${p}</li>`).join("")}</ul>
              <div class="exp-tags">${e.tags.map((t) => `<span>${t}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </div>`;
      })
      .join("");

    // Expand/collapse
    $$(".exp-header", wrap).forEach((header) => {
      const toggle = () => {
        const item = header.closest(".exp-item");
        const body = $(".exp-body", item);
        const open = item.classList.toggle("is-open");
        header.setAttribute("aria-expanded", open);
        body.style.maxHeight = open ? body.scrollHeight + "px" : 0;
      };
      header.addEventListener("click", toggle);
      header.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); }
      });
    });

    // Open first by default after layout
    requestAnimationFrame(() => {
      const first = $(".exp-item.is-open .exp-body", wrap);
      if (first) first.style.maxHeight = first.scrollHeight + "px";
    });
  }

  function renderProjects() {
    const grid = $("#projectsGrid");
    if (!grid || !D.projects) return;
    grid.innerHTML = D.projects
      .map(
        (p, i) => `
      <a class="project-card reveal" href="${p.link}" target="_blank" rel="noopener" data-cursor="hover">
        <div class="project-card__top">
          <span class="project-card__num">0${i + 1}</span>
          <span class="project-card__arrow">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 17L17 7M17 7H8M17 7v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
        <h3 class="project-card__name">${p.name}</h3>
        <p class="project-card__stack">${p.stack}</p>
        <p class="project-card__desc">${p.desc}</p>
        <div class="project-card__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      </a>`
      )
      .join("");
  }

  function renderMentoring() {
    const grid = $("#mentoringGrid");
    if (!grid || !D.mentoring) return;
    grid.innerHTML = D.mentoring
      .map(
        (m) => `
      <article class="mentor-card reveal" data-cursor="hover">
        <div class="mentor-card__icon">${m.icon}</div>
        <h3 class="mentor-card__title">${m.title}</h3>
        <p class="mentor-card__desc">${m.desc}</p>
      </article>`
      )
      .join("");
  }

  function renderCerts() {
    const list = $("#certsList");
    if (!list || !D.certs) return;
    list.innerHTML = D.certs.map((c) => `<li>${c}</li>`).join("");
  }

  /* -------------------- Typewriter -------------------- */
  function typewriter() {
    const el = $("#typewriter");
    if (!el || !D.roles || !D.roles.length) return;
    if (prefersReduced) { el.textContent = D.roles[0]; return; }
    let r = 0, c = 0, deleting = false;
    const tick = () => {
      const word = D.roles[r];
      el.textContent = word.substring(0, c);
      if (!deleting && c < word.length) { c++; setTimeout(tick, 55); }
      else if (!deleting && c === word.length) { deleting = true; setTimeout(tick, 1600); }
      else if (deleting && c > 0) { c--; setTimeout(tick, 28); }
      else { deleting = false; r = (r + 1) % D.roles.length; setTimeout(tick, 320); }
    };
    tick();
  }

  /* -------------------- Custom cursor -------------------- */
  function cursor() {
    const dot = $("#cursorDot");
    const ring = $("#cursorRing");
    if (!dot || !ring || window.matchMedia("(max-width: 900px)").matches) return;
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
    });
    const loop = () => {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("[data-cursor='hover']")) { ring.classList.add("is-hover"); dot.classList.add("is-hover"); }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("[data-cursor='hover']")) { ring.classList.remove("is-hover"); dot.classList.remove("is-hover"); }
    });
  }

  /* -------------------- Navigation -------------------- */
  function nav() {
    const navEl = $("#nav");
    const burger = $("#navBurger");
    const links = $("#navLinks");
    const onScroll = () => navEl.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (burger && links) {
      burger.addEventListener("click", () => {
        burger.classList.toggle("is-open");
        links.classList.toggle("is-open");
      });
      $$("a", links).forEach((a) =>
        a.addEventListener("click", () => {
          burger.classList.remove("is-open");
          links.classList.remove("is-open");
        })
      );
    }

    // Active link via section observation
    const sections = $$("main section[id]");
    const navLinks = $$("#navLinks a");
    const byId = {};
    navLinks.forEach((l) => (byId[l.getAttribute("href").slice(1)] = l));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("is-active"));
            const link = byId[en.target.id];
            if (link) link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* -------------------- Scroll progress -------------------- */
  function scrollProgress() {
    const bar = $("#scrollProgress");
    if (!bar) return;
    const upd = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  /* -------------------- Reveal on scroll -------------------- */
  function reveal() {
    const items = $$(".reveal");
    if (prefersReduced) { items.forEach((i) => i.classList.add("is-visible")); return; }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en, idx) => {
          if (en.isIntersecting) {
            setTimeout(() => en.target.classList.add("is-visible"), idx * 70);
            o.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach((i) => obs.observe(i));
  }

  /* -------------------- Animated counters -------------------- */
  function counters() {
    const nums = $$(".stat__num[data-count]");
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const target = +el.dataset.count;
          if (prefersReduced) { el.textContent = target; o.unobserve(el); return; }
          let cur = 0;
          const dur = 1400, start = performance.now();
          const step = (now) => {
            const p = Math.min((now - start) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target);
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          o.unobserve(el);
        });
      },
      { threshold: 0.6 }
    );
    nums.forEach((n) => obs.observe(n));
  }

  /* -------------------- Skill card glow follow -------------------- */
  function cardGlow() {
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".skill-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  }

  /* -------------------- Neural network canvas -------------------- */
  function neuralCanvas() {
    const canvas = $("#neuralCanvas");
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    let w, h, nodes = [], mouse = { x: -999, y: -999 }, raf;

    const COLORS = ["108,92,231", "0,210,255", "255,107,157"];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(Math.floor((w * h) / 14000), 90);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 1,
        c: COLORS[(Math.random() * COLORS.length) | 0],
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        // links
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x, dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(${n.c}, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
          }
        }
        // mouse interaction
        const mdx = n.x - mouse.x, mdy = n.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          ctx.strokeStyle = `rgba(0,210,255,${0.25 * (1 - mdist / 160)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${n.c}, 0.85)`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); });
    window.addEventListener("mousemove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });
    window.addEventListener("mouseleave", () => { mouse.x = -999; mouse.y = -999; });
  }

  /* -------------------- Loader -------------------- */
  function loader() {
    const el = $("#loader");
    if (!el) return;
    const finish = () => setTimeout(() => el.classList.add("is-done"), 500);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
  }

  /* -------------------- Parallax glow in hero -------------------- */
  function heroParallax() {
    const glow = $(".hero__glow");
    if (!glow || prefersReduced) return;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      glow.style.transform = `translate(-50%, calc(-50% + ${y * 0.25}px))`;
    }, { passive: true });
  }

  /* -------------------- Init -------------------- */
  function init() {
    $("#year").textContent = new Date().getFullYear();
    renderSkills();
    skillsInteractive();
    renderExperience();
    renderProjects();
    renderMentoring();
    renderCerts();
    typewriter();
    cursor();
    nav();
    scrollProgress();
    reveal();
    counters();
    cardGlow();
    neuralCanvas();
    heroParallax();
    loader();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
