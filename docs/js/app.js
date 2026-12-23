/**
 * Executive Portfolio Engine
 * Clean, scannable interactions tailored for Data Science & GenAI hiring managers.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    activeTrack: "top4",
    repoFilter: "all",
    showAllRepos: false,
    liveReposByName: {}
  };

  const $ = (id) => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 2500);
  }

  // Theme
  function initTheme() {
    const saved = localStorage.getItem("portfolio-theme");
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

    $("themeToggle").addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "light";
      const next = curr === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      showToast(`Switched to ${next} mode`);
    });
  }

  // Scroll Progress
  function initScrollProgress() {
    const bar = $("readingProgress");
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // Hero & Proof Strip
  function hydrateHero() {
    const { profile, proofStrip } = DATA;
    $("brandMonogram").textContent = profile.monogram;
    $("brandName").textContent = profile.name;
    $("brandRole").textContent = profile.role;
    $("availabilityText").textContent = profile.availability;
    $("locationText").textContent = profile.location;
    $("heroSummary").textContent = profile.summary;
    $("heroEmailText").textContent = profile.email;
    $("heroGithubLink").href = profile.githubUrl;
    $("heroDemoLink").href = profile.liveFraudDemoUrl;
    $("currentYear").textContent = String(new Date().getFullYear());

    const strip = $("proofStrip");
    strip.innerHTML = "";
    proofStrip.forEach((item) => {
      const cell = el("div", "ledger-cell");
      cell.appendChild(el("div", "ledger-cell-label mono", item.kicker));
      cell.appendChild(el("div", "ledger-cell-value", item.metric));
      cell.appendChild(el("div", "ledger-cell-detail", item.detail));
      strip.appendChild(cell);
    });
  }

  // Flagship Projects
  function renderTrackTabs() {
    const wrap = $("trackTabs");
    wrap.innerHTML = "";
    DATA.tracks.forEach((track) => {
      const btn = el(
        "button",
        `pill-btn${state.activeTrack === track.id ? " active" : ""}`,
        track.label
      );
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeTrack === track.id));
      btn.addEventListener("click", () => {
        state.activeTrack = track.id;
        renderTrackTabs();
        renderProjects();
      });
      wrap.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = $("projectsGrid");
    grid.innerHTML = "";

    const list = DATA.projects.filter((p) =>
      Array.isArray(p.tracks) ? p.tracks.includes(state.activeTrack) : true
    );

    list.forEach((proj) => {
      const card = el("article", `project-card${proj.featured ? " featured" : ""}`);

      const body = el("div");
      const top = el("div", "project-top");
      top.appendChild(el("span", "project-order mono", proj.order));
      top.appendChild(
        el("span", `tier-badge mono tone-${proj.tierTone || "cobalt"}`, proj.tier)
      );
      body.appendChild(top);

      body.appendChild(el("h3", "project-title", proj.title));
      body.appendChild(el("p", "project-impact mono", proj.impact));

      if (proj.kpis && proj.kpis.length) {
        const kpiRow = el("div", "card-kpis");
        proj.kpis.forEach((k) => {
          const cell = el("div", "card-kpi-cell");
          cell.appendChild(el("span", "card-kpi-label", k.label));
          cell.appendChild(el("span", "card-kpi-value", k.value));
          kpiRow.appendChild(cell);
        });
        body.appendChild(kpiRow);
      }

      const ul = el("ul", "project-bullets");
      proj.bullets.forEach((b) => {
        const li = el("li");
        if (typeof b === "object" && b.label) {
          li.appendChild(el("span", "bullet-label", `${b.label}:`));
          li.appendChild(document.createTextNode(` ${b.text}`));
        } else {
          li.textContent = String(b);
        }
        ul.appendChild(li);
      });
      body.appendChild(ul);

      if (proj.pipelineShort && proj.pipelineShort.length) {
        const strip = el("div", "pipeline-strip");
        proj.pipelineShort.forEach((step, idx) => {
          strip.appendChild(el("span", "", step));
          if (idx < proj.pipelineShort.length - 1) {
            strip.appendChild(el("span", "pipeline-strip-arrow", "→"));
          }
        });
        body.appendChild(strip);
      }

      const tags = el("div", "tag-row");
      proj.stack.forEach((tech) => tags.appendChild(el("span", "tech-tag", tech)));
      body.appendChild(tags);

      const actions = el("div", "project-actions");
      const inspectBtn = el("button", "inspect-btn", "Architecture & Trade-offs →");
      inspectBtn.type = "button";
      inspectBtn.addEventListener("click", () => openCaseModal(proj.id));

      const links = el("div", "card-link-group");
      const repoA = el("a", "card-link", "GitHub ↗");
      repoA.href = proj.repoUrl;
      repoA.target = "_blank";
      repoA.rel = "noopener noreferrer";
      links.appendChild(repoA);

      if (proj.liveDemoUrl) {
        const demoA = el("a", "card-link-accent");
        demoA.href = proj.liveDemoUrl;
        demoA.target = "_blank";
        demoA.rel = "noopener noreferrer";
        demoA.appendChild(el("span", "live-dot-inline"));
        demoA.appendChild(document.createTextNode("Live App ↗"));
        links.appendChild(demoA);
      }

      actions.appendChild(inspectBtn);
      actions.appendChild(links);

      card.appendChild(body);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  // Case Study Modal
  function openCaseModal(projectId) {
    const proj = DATA.projects.find((p) => p.id === projectId);
    if (!proj) return;

    $("modalMeta").textContent = `${proj.order} · ${proj.tier}`;
    $("modalTitle").textContent = proj.title;
    $("modalSubtitle").textContent = proj.impact;
    $("modalRepoLink").href = proj.repoUrl;

    const demoLink = $("modalDemoLink");
    if (proj.liveDemoUrl) {
      demoLink.href = proj.liveDemoUrl;
      demoLink.classList.remove("hidden");
    } else {
      demoLink.classList.add("hidden");
    }

    const pipeline = $("modalPipeline");
    pipeline.innerHTML = "";
    proj.architecture.forEach((step) => {
      const node = el("div", "pipeline-node");
      node.appendChild(el("strong", "", step.stage));
      node.appendChild(el("span", "", step.detail));
      pipeline.appendChild(node);
    });

    const tradeoffs = $("modalTradeoffs");
    tradeoffs.innerHTML = "";
    proj.tradeoffs.forEach((t) => tradeoffs.appendChild(el("li", "", t)));

    const stackRow = $("modalStack");
    stackRow.innerHTML = "";
    proj.stack.forEach((s) => stackRow.appendChild(el("span", "tech-tag", s)));

    $("caseModalBackdrop").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeCaseModal() {
    $("caseModalBackdrop").classList.add("hidden");
    document.body.style.overflow = "";
  }

  // Competencies & Standards
  function renderCompetencies() {
    const compGrid = $("competenciesGrid");
    compGrid.innerHTML = "";
    DATA.competencies.forEach((col) => {
      const card = el("div", "competency-card");
      card.appendChild(el("h3", "mono", col.title));
      const ul = el("ul", "competency-list");
      col.items.forEach((item) => ul.appendChild(el("li", "", item)));
      card.appendChild(ul);
      compGrid.appendChild(card);
    });

    const stdGrid = $("standardsGrid");
    stdGrid.innerHTML = "";
    DATA.standards.forEach((std) => {
      const card = el("div", "standard-card");
      if (std.number) {
        card.appendChild(el("span", "standard-num", std.number));
      }
      card.appendChild(el("h4", "", std.title));
      card.appendChild(el("p", "", std.body));
      stdGrid.appendChild(card);
    });
  }

  // Ordered Repository Index (synced with live GitHub stars/links)
  function getCategoryBucket(rank) {
    if (rank <= 4 || rank === 7) return "ai-ml";
    if (rank === 5 || rank === 6 || rank === 10) return "ds-eda";
    if (rank === 8 || rank === 9) return "sql";
    return "rest";
  }

  function buildOrderedRepoRows() {
    const rows = Object.entries(DATA.repoPriority).map(([name, info]) => {
      const live = state.liveReposByName[name];
      return {
        name,
        rank: info.rank,
        bucket: getCategoryBucket(info.rank),
        category: info.category,
        tone: info.tone || "neutral",
        summary: (live && live.description) || info.summary,
        url: (live && live.html_url) || `${DATA.profile.githubUrl}/${name}`,
        language: (live && live.language) || "",
        stars: live ? live.stargazers_count || 0 : 0
      };
    });

    // Include any new public repos pushed to GitHub later (skipping profile README repo)
    Object.values(state.liveReposByName).forEach((live) => {
      if (
        live.name !== DATA.profile.githubUsername &&
        !DATA.repoPriority[live.name]
      ) {
        rows.push({
          name: live.name,
          rank: 999,
          bucket: "rest",
          category: live.language || "Repository",
          tone: "neutral",
          summary: live.description || "Public repository on GitHub.",
          url: live.html_url,
          language: live.language || "",
          stars: live.stargazers_count || 0
        });
      }
    });

    rows.sort((a, b) => a.rank - b.rank || b.stars - a.stars);
    return rows;
  }

  function renderRepoLedger() {
    const allRows = buildOrderedRepoRows();
    const filtered =
      state.repoFilter === "all"
        ? allRows
        : allRows.filter((r) => r.bucket === state.repoFilter);

    const visible = state.showAllRepos ? filtered : filtered.slice(0, 6);
    const ledger = $("repoLedger");
    ledger.innerHTML = "";

    visible.forEach((repo) => {
      const row = el("a", "repo-row");
      row.href = repo.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";

      const catWrap = el("span", "repo-row-cat");
      catWrap.appendChild(
        el("span", `tier-badge mono tone-${repo.tone}`, repo.category)
      );
      row.appendChild(catWrap);
      row.appendChild(el("span", "repo-row-name", repo.name));
      row.appendChild(el("span", "repo-row-desc", repo.summary));

      const metaParts = [];
      if (repo.language) metaParts.push(repo.language);
      if (repo.stars > 0) metaParts.push(`★ ${repo.stars}`);
      metaParts.push("↗");
      row.appendChild(el("span", "repo-row-meta mono", metaParts.join(" · ")));

      ledger.appendChild(row);
    });

    const toggleBtn = $("toggleAllReposBtn");
    if (filtered.length > 6) {
      toggleBtn.classList.remove("hidden");
      toggleBtn.textContent = state.showAllRepos
        ? "Collapse to Top 6"
        : `Expand Full ${filtered.length}-Repo Archive`;
    } else {
      toggleBtn.classList.add("hidden");
    }
  }

  async function syncGitHubRepos() {
    const statusEl = $("ghApiStatus");
    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(
          DATA.profile.githubUsername
        )}/repos?sort=updated&per_page=100`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const repos = await res.json();
      if (Array.isArray(repos)) {
        const projectRepos = repos.filter(
          (r) => r.name !== DATA.profile.githubUsername
        );
        projectRepos.forEach((r) => {
          state.liveReposByName[r.name] = r;
        });
        statusEl.textContent = `Live · ${projectRepos.length} repos synced`;
        statusEl.classList.add("ok");
        renderRepoLedger();
      }
    } catch {
      statusEl.textContent = "Curated Index · @pranshupardeshi0626";
      renderRepoLedger();
    }
  }

  // Clipboard
  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
      showToast(`Copied ${email}`);
    }
  }

  function bindEvents() {
    $("copyEmailHeroBtn").addEventListener("click", copyEmail);
    $("copyEmailFooterBtn").addEventListener("click", copyEmail);
    $("printBriefBtn").addEventListener("click", () => window.print());
    $("printBriefFooterBtn").addEventListener("click", () => window.print());

    $("closeCaseModal").addEventListener("click", closeCaseModal);
    $("closeCaseModalFooter").addEventListener("click", closeCaseModal);
    $("caseModalBackdrop").addEventListener("click", (e) => {
      if (e.target === $("caseModalBackdrop")) closeCaseModal();
    });

    $("repoFilterSelect").addEventListener("change", (e) => {
      state.repoFilter = e.target.value;
      state.showAllRepos = false;
      renderRepoLedger();
    });

    $("toggleAllReposBtn").addEventListener("click", () => {
      state.showAllRepos = !state.showAllRepos;
      renderRepoLedger();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("caseModalBackdrop").classList.contains("hidden")) {
        closeCaseModal();
      }
    });
  }

  function initActiveNav() {
    const links = Array.from(document.querySelectorAll(".nav-links a"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          links.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    sections.forEach((sec) => obs.observe(sec));
  }

  function init() {
    initTheme();
    initScrollProgress();
    initActiveNav();
    hydrateHero();
    renderTrackTabs();
    renderProjects();
    renderCompetencies();
    renderRepoLedger();
    bindEvents();
    syncGitHubRepos();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
