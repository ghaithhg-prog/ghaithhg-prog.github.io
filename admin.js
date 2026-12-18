(function () {
  "use strict";

  const THEME_KEY = "mgg-theme";
  const themeBtn = document.getElementById("admin-theme-toggle");
  const themeMeta = document.getElementById("meta-theme-color");

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist) {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeMeta) themeMeta.setAttribute("content", isLight ? "#f4f7fc" : "#090d16");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(isLight));
      themeBtn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    }
    if (persist) {
      try { localStorage.setItem(THEME_KEY, isLight ? "light" : "dark"); } catch (e) {}
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener("click", () => applyTheme(getTheme() === "light" ? "dark" : "light", true));
  }
  applyTheme(getTheme(), false);

  const INITIAL_CATALOG = [
    {
      id: "masar",
      name: "MASAR",
      ar: "",
      initials: "M",
      filterCats: ["games"],
      categories: "Game",
      status: "Playable",
      summary: "Historical paths & open-world adventure through heritage-inspired landscapes.",
      info: "An open-world historical adventure exploring heritage-inspired landscapes, traversal and discovery.",
      tags: ["Unity", "C#", "3D", "Open World"],
      cover: "assets/covers/masar.jpg",
      c1: "#00f0ff",
      c2: "#8b5cf6",
      links: {
        webgl: "play/masar/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/masar-v1/MASAR.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/masar-v1/MASAR.windows.zip"
      },
      bullets: []
    },
    {
      id: "lovequest",
      name: "Love Quest",
      ar: "",
      initials: "LQ",
      filterCats: ["games"],
      categories: "Game",
      status: "Playable",
      summary: "Interactive 3D puzzle-adventure with story-driven levels and stylized characters.",
      info: "A stylized 3D puzzle-adventure with story-driven levels, character animation and collectible progression.",
      tags: ["Unity", "C#", "3D Puzzle", "Story"],
      cover: "assets/covers/lovequest.jpg",
      c1: "#ff4d8d",
      c2: "#8b5cf6",
      links: {
        webgl: "play/love-quest/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/love-quest-v1/LoveQuest.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/love-quest-v1/Love.Quest.Windows.zip"
      },
      bullets: []
    },
    {
      id: "maqamat",
      name: "Maqamat Islands",
      ar: "",
      initials: "MI",
      filterCats: ["games"],
      categories: "Game",
      status: "In Dev",
      summary: "Heritage exploration and platforming adventure built around Arabic music modes.",
      info: "A heritage exploration and platforming adventure built around Arabic musical modes (maqamat).",
      tags: ["Unity", "C#", "Platformer", "Music"],
      cover: "assets/covers/maqamat.jpg",
      c1: "#22d3a7",
      c2: "#00f0ff",
      links: {},
      bullets: []
    },
    {
      id: "beanstalk",
      name: "BeanstalkWar — Art Revamp",
      ar: "",
      initials: "BW",
      filterCats: ["games"],
      categories: "Game",
      status: "In Dev",
      summary: "Reimagined art & strategy game with a full visual overhaul and reworked combat.",
      info: "A strategy game rebuilt with a complete art revamp, reworked characters and refined combat.",
      tags: ["Unity", "C#", "Strategy", "Art Revamp"],
      cover: "assets/covers/beanstalk.jpg",
      c1: "#84cc16",
      c2: "#00f0ff",
      links: {},
      bullets: []
    },
    {
      id: "crazychess",
      name: "Crazy Chess",
      ar: "",
      initials: "CC",
      filterCats: ["games"],
      categories: "Game",
      status: "Playable",
      summary: "Unconventional chaotic chess strategy where the classic rules are pushed to their limits.",
      info: "An unconventional, chaotic take on chess strategy where familiar rules are pushed to their limits.",
      tags: ["Unity", "C#", "Strategy", "Chess"],
      cover: "assets/covers/crazychess.jpg",
      c1: "#f59e0b",
      c2: "#8b5cf6",
      links: {
        webgl: "play/crazy-chess/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/crazy-chess-v1/crazy.chess.android.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/crazy-chess-v1/CrazyChess-Windows.zip"
      },
      bullets: []
    },
    {
      id: "digestive",
      name: "DigestiveQuest",
      ar: "",
      initials: "DQ",
      filterCats: ["games", "apps"],
      categories: "Game · App",
      status: "In Dev",
      summary: "Interactive educational science game & app exploring the human digestive system.",
      info: "An interactive educational science game and app that explores the human digestive system through play.",
      tags: ["Unity", "C#", "Education", "Science"],
      cover: "assets/covers/digestive.jpg",
      c1: "#f472b6",
      c2: "#00f0ff",
      links: {},
      bullets: []
    },
    {
      id: "quran",
      name: "Rawdat Al Quran",
      ar: "روضة القرآن الكريم",
      initials: "RQ",
      filterCats: ["games", "apps"],
      categories: "Game · App",
      status: "In Dev",
      summary: "Interactive Islamic educational game & app for children — learning through play.",
      info: "An interactive Islamic educational game and app for children, designed for learning through play.",
      tags: ["Unity", "Education", "Arabic", "Kids"],
      cover: "assets/covers/quran.jpg",
      c1: "#34d399",
      c2: "#8b5cf6",
      links: {},
      bullets: []
    },
    {
      id: "aigamestudio",
      name: "AI Game Studio",
      ar: "",
      initials: "AI",
      filterCats: ["apps"],
      categories: "App · Tool",
      status: "Architecture",
      summary: "Agentic AI suite with specialized agents, skills and servers for automated game quality & development.",
      info: "An agentic AI suite: specialized agents, reusable skills, QA gate evaluation and MCP bridges between Blender and Unity for automated game production.",
      tags: ["Agents", "MCP", "Unity", "Blender"],
      cover: "assets/covers/aigamestudio.jpg",
      c1: "#8b5cf6",
      c2: "#00f0ff",
      links: {},
      bullets: [
        "10 specialized agents (producer, 3D artists, rigging, Unity integration, QA)",
        "Reusable skills: Blender->Mixamo pipeline, stylized level builder, URP texture packing",
        "Quality gates with automated batch QA inside Unity",
        "MCP bridges to Blender and Unity, plus structured telemetry"
      ],
      bulletKey: "architecture"
    },
    {
      id: "batteries",
      name: "Batteries System — go-batterie-php",
      ar: "",
      initials: "BT",
      filterCats: ["apps"],
      categories: "App · Web",
      status: "Live Demo",
      summary: "Web platform for mobile battery sales with a car-delivery service — catalog, vehicle search and WhatsApp ordering, backed by a PHP admin panel.",
      info: "A web platform for mobile battery sales with a car-delivery service: branded battery catalog, vehicle search, cart and WhatsApp ordering, backed by a PHP API and a protected admin panel.",
      tags: ["PHP", "JavaScript", "JSON", "Admin Panel"],
      cover: "assets/covers/batteries.jpg",
      c1: "#fbbf24",
      c2: "#22d3a7",
      links: { web: "demos/go-batterie/index.html" },
      bullets: [
        "Frontend: semantic HTML, responsive CSS, vanilla JavaScript",
        "Backend: PHP API with authenticated admin routes",
        "Data: JSON storage with atomic writes and locking",
        "Security: secrets isolated in an ignored config.local.php"
      ],
      bulletKey: "details"
    },
    {
      id: "marwen",
      name: "Marwen Oueslati Photography",
      ar: "",
      initials: "MO",
      filterCats: ["media"],
      categories: "Web · Media",
      status: "Live Demo",
      summary: "Promotional photography portfolio and booking showcase — galleries, films and inquiry form, with a PHP/JSON backend and admin panel.",
      info: "A promotional photography portfolio and booking showcase for a photographer: hero slideshow, photo and video galleries, and an inquiry form — backed by a PHP/JSON backend with an admin panel.",
      tags: ["PHP", "JavaScript", "JSON", "Portfolio"],
      cover: "assets/covers/marwen.jpg",
      c1: "#e879f9",
      c2: "#00f0ff",
      links: { web: "demos/marwen-photography/index.html" },
      bullets: []
    },
    {
      id: "friends",
      name: "Friends of the Magical Tree (GEO Animation World)",
      ar: "",
      initials: "FT",
      filterCats: ["media"],
      categories: "Media",
      status: "Series",
      summary: "Creative YouTube video series & storytelling channel with original animated content on GEO Animation World.",
      info: "GEO Animation World — a creative YouTube channel with original animated stories and the Friends of the Magical Tree series.",
      tags: ["YouTube", "Animation", "Storytelling"],
      cover: "assets/covers/friends.jpg",
      c1: "#22d3a7",
      c2: "#84cc16",
      links: { youtube: "https://www.youtube.com/@GEO_ANIMATION_WORLD" },
      bullets: []
    }
  ];

  const catalog = INITIAL_CATALOG.map((item) => ({
    ...item,
    tags: [...item.tags],
    filterCats: [...item.filterCats],
    links: { ...item.links },
    bullets: [...(item.bullets || [])]
  }));

  let activeIndex = 0;
  let activeOutTab = "full-js";

  const pillsEl = document.getElementById("project-pills");
  const countEl = document.getElementById("catalog-count");
  const previewEl = document.getElementById("live-preview");
  const outputEl = document.getElementById("output-code");
  const copyFeedbackEl = document.getElementById("copy-feedback");

  const fId = document.getElementById("f-id");
  const fInitials = document.getElementById("f-initials");
  const fName = document.getElementById("f-name");
  const fAr = document.getElementById("f-ar");
  const fCatLabel = document.getElementById("f-cat-label");
  const fStatus = document.getElementById("f-status");
  const fSummary = document.getElementById("f-summary");
  const fInfo = document.getElementById("f-info");
  const fTags = document.getElementById("f-tags");
  const fCover = document.getElementById("f-cover");
  const fC1 = document.getElementById("f-c1");
  const fC1Hex = document.getElementById("f-c1-hex");
  const fC2 = document.getElementById("f-c2");
  const fC2Hex = document.getElementById("f-c2-hex");
  const fWebgl = document.getElementById("f-webgl");
  const fApk = document.getElementById("f-apk");
  const fWindows = document.getElementById("f-windows");
  const fWeb = document.getElementById("f-web");
  const fYoutube = document.getElementById("f-youtube");
  const fBullets = document.getElementById("f-bullets");
  const catBoxes = Array.from(document.querySelectorAll('input[name="cat"]'));

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sanitizeColor(color, fallback) {
    return /^#[0-9a-f]{3,8}$/i.test(String(color || "").trim()) ? color.trim() : fallback;
  }

  function slugify(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "")
      .slice(0, 24) || "newproject";
  }

  function renderPills() {
    countEl.textContent = `${catalog.length} Projects`;
    pillsEl.innerHTML = "";
    catalog.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `proj-pill${idx === activeIndex ? " is-active" : ""}`;
      btn.textContent = item.name || item.id || `Project ${idx + 1}`;
      btn.addEventListener("click", () => {
        activeIndex = idx;
        loadForm(catalog[activeIndex]);
        renderPills();
      });
      pillsEl.appendChild(btn);
    });
  }

  function loadForm(item) {
    fId.value = item.id || "";
    fInitials.value = item.initials || "";
    fName.value = item.name || "";
    fAr.value = item.ar || "";
    fCatLabel.value = item.categories || "";
    fStatus.value = item.status || "Playable";
    fSummary.value = item.summary || "";
    fInfo.value = item.info || "";
    fTags.value = (item.tags || []).join(", ");
    fCover.value = item.cover || "";
    fC1.value = sanitizeColor(item.c1, "#00f0ff");
    fC1Hex.value = sanitizeColor(item.c1, "#00f0ff");
    fC2.value = sanitizeColor(item.c2, "#8b5cf6");
    fC2Hex.value = sanitizeColor(item.c2, "#8b5cf6");
    fWebgl.value = item.links?.webgl || "";
    fApk.value = item.links?.apk || "";
    fWindows.value = item.links?.windows || "";
    fWeb.value = item.links?.web || "";
    fYoutube.value = item.links?.youtube || "";
    fBullets.value = (item.bullets || []).join("\n");
    catBoxes.forEach((cb) => {
      cb.checked = (item.filterCats || []).includes(cb.value);
    });
    renderPreview();
    renderOutput();
  }

  function syncCurrentFromForm() {
    const item = catalog[activeIndex];
    item.id = fId.value.trim() || "project";
    item.initials = (fInitials.value.trim() || "PR").toUpperCase();
    item.name = fName.value.trim() || "Untitled Project";
    item.ar = fAr.value.trim();
    item.filterCats = catBoxes.filter((cb) => cb.checked).map((cb) => cb.value);
    if (!item.filterCats.length) item.filterCats = ["games"];
    item.categories = fCatLabel.value.trim() || "Game";
    item.status = fStatus.value;
    item.summary = fSummary.value.trim();
    item.info = fInfo.value.trim() || item.summary;
    item.tags = fTags.value.split(",").map((t) => t.trim()).filter(Boolean);
    item.cover = fCover.value.trim();
    item.c1 = sanitizeColor(fC1Hex.value, "#00f0ff");
    item.c2 = sanitizeColor(fC2Hex.value, "#8b5cf6");

    const links = {};
    if (fWebgl.value.trim()) links.webgl = fWebgl.value.trim();
    if (fApk.value.trim()) links.apk = fApk.value.trim();
    if (fWindows.value.trim()) links.windows = fWindows.value.trim();
    if (fWeb.value.trim()) links.web = fWeb.value.trim();
    if (fYoutube.value.trim()) links.youtube = fYoutube.value.trim();
    item.links = links;

    item.bullets = fBullets.value.split("\n").map((line) => line.trim()).filter(Boolean);

    renderPills();
    renderPreview();
    renderOutput();
  }

  function statusClass(status) {
    if (status === "In Dev") return "card-status--dev";
    if (status === "Architecture") return "card-status--suite";
    return "card-status--live";
  }

  function getPlatformsAndChips(item) {
    const platforms = [];
    const chips = [];
    if (item.links.webgl || item.filterCats.includes("games")) {
      if (!item.links.web || item.links.webgl) {
        platforms.push({ cls: "pbadge--webgl", label: "WebGL" });
        chips.push({ key: "webgl", label: "Play WebGL" });
      }
    }
    if (item.links.web) {
      platforms.push({ cls: "pbadge--web", label: "Web" });
      chips.push({ key: "web", label: item.filterCats.includes("media") ? "Live Demo" : "Live Preview" });
    }
    if (item.links.apk || (item.filterCats.includes("games") && !item.links.youtube)) {
      platforms.push({ cls: "pbadge--android", label: "Android" });
      chips.push({ key: "apk", label: "Android APK" });
    }
    if (item.links.windows || (item.filterCats.includes("games") && !item.links.youtube)) {
      platforms.push({ cls: "pbadge--windows", label: "Windows" });
      chips.push({ key: "windows", label: "Windows" });
    }
    if (item.links.youtube) {
      platforms.push({ cls: "pbadge--video", label: "YouTube" });
      chips.push({ key: "youtube", label: "Watch on YouTube" });
    }
    if (!platforms.length) {
      platforms.push({ cls: "pbadge--tool", label: "Tool" });
      chips.push({ key: "architecture", label: "Explore Architecture" });
    }
    if (item.bullets && item.bullets.length && item.bulletKey === "details") {
      chips.push({ key: "details", label: "Details" });
    }
    return { platforms, chips };
  }

  function renderPreview() {
    const item = catalog[activeIndex];
    const { platforms, chips } = getPlatformsAndChips(item);

    const pbadgesHtml = platforms.map((p) => `<span class="pbadge ${p.cls}">${escHtml(p.label)}</span>`).join("");
    const tagsHtml = item.tags.map((t) => `<li>${escHtml(t)}</li>`).join("");
    const chipsHtml = chips.map((c) => `<button type="button" class="chip" data-platform="${c.key}">${escHtml(c.label)}</button>`).join("");
    const arHtml = item.ar ? ` <span class="ar">${escHtml(item.ar)}</span>` : "";

    previewEl.innerHTML = `
      <article class="project-card glass is-visible">
        <div class="card-visual" style="--c1:${sanitizeColor(item.c1, "#00f0ff")};--c2:${sanitizeColor(item.c2, "#8b5cf6")}">
          <span class="card-mark">${escHtml(item.initials)}</span>
          <div class="card-platforms">${pbadgesHtml}</div>
        </div>
        <div class="card-body">
          <div class="card-top">
            <span class="card-cat">${escHtml(item.categories)}</span>
            <span class="card-status ${statusClass(item.status)}">${escHtml(item.status)}</span>
          </div>
          <h3>${escHtml(item.name)}${arHtml}</h3>
          <p>${escHtml(item.summary || item.info)}</p>
          <ul class="card-tags">${tagsHtml}</ul>
          <div class="card-actions">${chipsHtml}</div>
        </div>
      </article>
    `;

    if (item.cover) {
      const visual = previewEl.querySelector(".card-visual");
      const img = document.createElement("img");
      img.className = "card-cover";
      img.alt = `${item.name} cover`;
      img.addEventListener("load", () => visual.classList.add("has-cover"));
      img.addEventListener("error", () => {
        visual.classList.remove("has-cover");
        img.remove();
      });
      visual.prepend(img);
      img.src = item.cover;
    }
  }

  function toAppJsObject(item) {
    const displayName = item.ar ? `${item.name} — ${item.ar}` : item.name;
    const obj = {
      name: displayName,
      initials: item.initials,
      categories: item.categories,
      cover: item.cover || `assets/covers/${item.id}.jpg`,
      links: item.links,
      info: item.info || item.summary
    };
    if (item.bullets && item.bullets.length) {
      obj[item.bulletKey || "details"] = item.bullets;
    }
    return obj;
  }

  function renderCardHtml(item) {
    const { platforms, chips } = getPlatformsAndChips(item);
    const pbadges = platforms.map((p) => `                <span class="pbadge ${p.cls}">${escHtml(p.label)}</span>`).join("\n");
    const tagsLis = item.tags.map((t) => `<li>${escHtml(t)}</li>`).join("");
    const chipsHtml = chips.map((c) => `                <button class="chip" data-platform="${c.key}">${escHtml(c.label)}</button>`).join("\n");
    const arHtml = item.ar ? ` <span class="ar">${escHtml(item.ar)}</span>` : "";

    return `          <!-- ${item.name} -->
          <article class="project-card glass reveal" data-categories="${item.filterCats.join(" ")}" data-project="${escHtml(item.id)}" data-tags="${escHtml(item.tags.join(" "))}">
            <div class="card-visual" style="--c1:${sanitizeColor(item.c1, "#00f0ff")};--c2:${sanitizeColor(item.c2, "#8b5cf6")}">
              <span class="card-mark">${escHtml(item.initials)}</span>
              <div class="card-platforms">
${pbadges}
              </div>
            </div>
            <div class="card-body">
              <div class="card-top">
                <span class="card-cat">${escHtml(item.categories)}</span>
                <span class="card-status ${statusClass(item.status)}">${escHtml(item.status)}</span>
              </div>
              <h3>${escHtml(item.name)}${arHtml}</h3>
              <p>${escHtml(item.summary || item.info)}</p>
              <ul class="card-tags" aria-label="Tech stack">
                ${tagsLis}
              </ul>
              <div class="card-actions">
${chipsHtml}
              </div>
            </div>
          </article>`;
  }

  function renderOutput() {
    const item = catalog[activeIndex];
    if (activeOutTab === "full-js") {
      const all = {};
      catalog.forEach((entry) => {
        all[entry.id] = toAppJsObject(entry);
      });
      outputEl.value = `const PROJECTS = ${JSON.stringify(all, null, 2)};`;
    } else if (activeOutTab === "single-js") {
      const entry = toAppJsObject(item);
      outputEl.value = `${JSON.stringify(item.id)}: ${JSON.stringify(entry, null, 2)}`;
    } else if (activeOutTab === "card-html") {
      outputEl.value = renderCardHtml(item);
    } else {
      outputEl.value = JSON.stringify(catalog, null, 2);
    }
  }

  document.getElementById("project-form").addEventListener("input", (e) => {
    if (e.target === fC1) fC1Hex.value = fC1.value;
    if (e.target === fC1Hex && /^#[0-9a-f]{6}$/i.test(fC1Hex.value)) fC1.value = fC1Hex.value;
    if (e.target === fC2) fC2Hex.value = fC2.value;
    if (e.target === fC2Hex && /^#[0-9a-f]{6}$/i.test(fC2Hex.value)) fC2.value = fC2Hex.value;
    syncCurrentFromForm();
  });

  document.getElementById("btn-default-cover").addEventListener("click", () => {
    const id = fId.value.trim() || slugify(fName.value);
    fCover.value = `assets/covers/${id}.jpg`;
    syncCurrentFromForm();
  });

  document.getElementById("btn-new-project").addEventListener("click", () => {
    const n = catalog.length + 1;
    catalog.push({
      id: `project${n}`,
      name: `New Project ${n}`,
      ar: "",
      initials: `P${n}`,
      filterCats: ["games"],
      categories: "Game",
      status: "Playable",
      summary: "Describe the project briefly for the card.",
      info: "Detailed description shown inside the platform modal.",
      tags: ["Unity", "C#", "3D"],
      cover: `assets/covers/project${n}.jpg`,
      c1: "#00f0ff",
      c2: "#8b5cf6",
      links: {},
      bullets: []
    });
    activeIndex = catalog.length - 1;
    renderPills();
    loadForm(catalog[activeIndex]);
  });

  document.querySelectorAll(".out-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeOutTab = tab.dataset.out;
      document.querySelectorAll(".out-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderOutput();
    });
  });

  document.getElementById("btn-copy-code").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(outputEl.value);
      copyFeedbackEl.textContent = "Copied to clipboard!";
    } catch (err) {
      outputEl.select();
      document.execCommand("copy");
      copyFeedbackEl.textContent = "Copied!";
    }
    setTimeout(() => { copyFeedbackEl.textContent = ""; }, 2400);
  });

  document.getElementById("btn-download-json").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(catalog, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mgg-projects.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  renderPills();
  loadForm(catalog[activeIndex]);

  /* ------------------------------------- live analytics + GitHub stats */
  const REPO_RELEASES_API = "https://api.github.com/repos/ghaithhg-prog/ghaithhg-prog.github.io/releases";
  const GC_STORAGE_KEY = "mgg-goatcounter-site";
  const kpiVisitsAll = document.getElementById("kpi-visits-all");
  const kpiVisitsAllSub = document.getElementById("kpi-visits-all-sub");
  const kpiVisits24h = document.getElementById("kpi-visits-24h");
  const kpiVisits24hSub = document.getElementById("kpi-visits-24h-sub");
  const kpiGhDownloads = document.getElementById("kpi-gh-downloads");
  const kpiGhReleases = document.getElementById("kpi-gh-releases");
  const visitsStatusEl = document.getElementById("visits-status");
  const releasesGridEl = document.getElementById("releases-grid");
  const statsUpdatedEl = document.getElementById("stats-updated");
  const gcForm = document.getElementById("gc-form");
  const gcSiteInput = document.getElementById("gc-site-input");
  const gcCodePreview = document.getElementById("gc-code-preview");

  function getGoatCounterSite() {
    try {
      const saved = (localStorage.getItem(GC_STORAGE_KEY) || "ghaithhg-prog").trim();
      return /^[a-z0-9-]+$/i.test(saved) ? saved : "ghaithhg-prog";
    } catch (e) {
      return "ghaithhg-prog";
    }
  }

  function formatReleaseTitle(tag, name) {
    if (name && name.trim()) return name.trim();
    return tag.replace(/-v\d+$/i, "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  }

  async function loadGitHubReleaseStats() {
    try {
      const res = await fetch(REPO_RELEASES_API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const releases = await res.json();

      let totalDownloads = 0;
      releases.forEach((rel) => {
        (rel.assets || []).forEach((a) => {
          totalDownloads += Number(a.download_count || 0);
        });
      });

      kpiGhDownloads.textContent = totalDownloads.toLocaleString();
      kpiGhReleases.textContent = String(releases.length);

      if (!releases.length) {
        releasesGridEl.innerHTML = `<div class="release-card"><span class="stats-meta">No published GitHub Releases yet.</span></div>`;
        return;
      }

      releasesGridEl.innerHTML = releases.map((rel) => {
        const assets = rel.assets || [];
        const relTotal = assets.reduce((sum, a) => sum + Number(a.download_count || 0), 0);
        const title = escHtml(formatReleaseTitle(rel.tag_name, rel.name));
        const tag = escHtml(rel.tag_name);
        const assetsHtml = assets.map((a) => `
          <div class="asset-row">
            <span class="asset-name">${escHtml(a.name)} <small class="asset-size">(${formatBytes(a.size)})</small></span>
            <span class="asset-count">${Number(a.download_count || 0).toLocaleString()}</span>
          </div>
        `).join("");

        return `
          <article class="release-card">
            <div class="release-head">
              <div>
                <h3>${title}</h3>
                <span class="stats-meta">${tag}</span>
              </div>
              <span class="release-total">${relTotal.toLocaleString()} dl</span>
            </div>
            <div class="release-assets">${assetsHtml}</div>
          </article>
        `;
      }).join("");
    } catch (err) {
      kpiGhDownloads.textContent = "—";
      kpiGhReleases.textContent = "—";
      releasesGridEl.innerHTML = `<div class="release-card"><span class="stats-meta">Unable to reach GitHub Releases API right now (${escHtml(err.message)}).</span></div>`;
    }
  }

  async function loadGoatCounterStats() {
    const site = getGoatCounterSite();
    if (gcSiteInput) gcSiteInput.value = site;
    if (gcCodePreview) gcCodePreview.textContent = site;

    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const allUrl = `https://${encodeURIComponent(site)}.goatcounter.com/counter/TOTAL.json`;
    const dayUrl = `https://${encodeURIComponent(site)}.goatcounter.com/counter/TOTAL.json?start=${yesterday}`;

    try {
      const [allRes, dayRes] = await Promise.all([fetch(allUrl), fetch(dayUrl)]);
      if (!allRes.ok) throw new Error(`HTTP ${allRes.status}`);
      const allData = await allRes.json();
      const dayData = dayRes.ok ? await dayRes.json() : null;

      kpiVisitsAll.textContent = String(allData.count || "0");
      kpiVisitsAllSub.textContent = `Live · ${site}.goatcounter.com`;
      kpiVisits24h.textContent = dayData ? String(dayData.count || "0") : "—";
      kpiVisits24hSub.textContent = `Since ${yesterday}`;

      visitsStatusEl.textContent = "Visits Live";
      visitsStatusEl.className = "card-status card-status--live";
    } catch (err) {
      kpiVisitsAll.textContent = "Setup";
      kpiVisitsAllSub.textContent = err.message.includes("403")
        ? "Enable public counter in GoatCounter Settings"
        : `Activate ${site}.goatcounter.com`;
      kpiVisits24h.textContent = "Setup";
      kpiVisits24hSub.textContent = err.message.includes("403")
        ? "Settings → Site → Allow adding visitor counts"
        : "Pending public counter";
      visitsStatusEl.textContent = "Setup Needed";
      visitsStatusEl.className = "card-status card-status--dev";
    }
  }

  async function refreshAllStats() {
    statsUpdatedEl.textContent = "Refreshing live stats…";
    await Promise.all([loadGitHubReleaseStats(), loadGoatCounterStats()]);
    statsUpdatedEl.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
  }

  if (gcForm && gcSiteInput) {
    gcForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = gcSiteInput.value.trim().replace(/[^a-z0-9-]/gi, "");
      if (!val) return;
      try { localStorage.setItem(GC_STORAGE_KEY, val); } catch (err) {}
      loadGoatCounterStats();
    });
  }

  document.getElementById("btn-refresh-stats").addEventListener("click", refreshAllStats);
  refreshAllStats();
})();
