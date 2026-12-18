/* ==========================================================================
   MGG Portfolio — interactions
   - multi-category filtering
   - platform modal (WebGL / APK / Windows / Web)
   - smooth scrolling, scroll-spy, back-to-top
   - ambient particle field
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ data */

  /**
   * Project metadata.
   * `links` holds real URLs once a build is published.
   * Leave a key out (or set it to null) and the modal shows a graceful
   * "coming soon" state instead of a dead button.
   */
  const PROJECTS = {
    masar: {
      name: "MASAR",
      initials: "M",
      categories: "Game",
      cover: "assets/covers/masar.jpg",
      previews: [
        "assets/previews/masar-1.jpg",
        "assets/previews/masar-2.jpg"
      ],
      links: {
        webgl: "play/masar/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/masar-v1/MASAR.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/masar-v1/MASAR.windows.zip"
      },
      info: "An open-world historical adventure exploring heritage-inspired landscapes, traversal and discovery."
    },
    lovequest: {
      name: "Love Quest",
      initials: "LQ",
      categories: "Game",
      cover: "assets/covers/lovequest.jpg",
      previews: [
        "assets/previews/lovequest-1.jpg",
        "assets/previews/lovequest-2.jpg"
      ],
      links: {
        webgl: "play/love-quest/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/love-quest-v1/LoveQuest.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/love-quest-v1/Love.Quest.Windows.zip"
      },
      info: "A stylized 3D puzzle-adventure with story-driven levels, character animation and collectible progression."
    },
    maqamat: {
      name: "Maqamat Islands",
      initials: "MI",
      categories: "Game",
      links: {},
      info: "A heritage exploration and platforming adventure built around Arabic musical modes (maqamat)."
    },
    beanstalk: {
      name: "BeanstalkWar — Art Revamp",
      initials: "BW",
      categories: "Game",
      links: {},
      info: "A strategy game rebuilt with a complete art revamp, reworked characters and refined combat."
    },
    crazychess: {
      name: "Crazy Chess",
      initials: "CC",
      categories: "Game",
      cover: "assets/covers/crazychess.jpg",
      previews: [
        "assets/previews/crazychess-1.jpg",
        "assets/previews/crazychess-2.jpg",
        "assets/previews/crazychess-3.jpg"
      ],
      links: {
        webgl: "play/crazy-chess/index.html",
        apk: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/crazy-chess-v1/crazy.chess.android.apk",
        windows: "https://github.com/ghaithhg-prog/ghaithhg-prog.github.io/releases/download/crazy-chess-v1/CrazyChess-Windows.zip"
      },
      info: "An unconventional, chaotic take on chess strategy where familiar rules are pushed to their limits."
    },
    digestive: {
      name: "DigestiveQuest",
      initials: "DQ",
      categories: "Game · App",
      links: {},
      info: "An interactive educational science game and app that explores the human digestive system through play."
    },
    quran: {
      name: "Rawdat Al Quran — روضة القرآن الكريم",
      initials: "RQ",
      categories: "Game · App",
      links: {},
      info: "An interactive Islamic educational game and app for children, designed for learning through play."
    },
    aigamestudio: {
      name: "AI Game Studio",
      initials: "AI",
      categories: "App · Tool",
      links: {},
      info: "An agentic AI suite: specialized agents, reusable skills, QA gate evaluation and MCP bridges between Blender and Unity for automated game production.",
      architecture: [
        "10 specialized agents (producer, 3D artists, rigging, Unity integration, QA)",
        "Reusable skills: Blender→Mixamo pipeline, stylized level builder, URP texture packing",
        "Quality gates with automated batch QA inside Unity",
        "MCP bridges to Blender and Unity, plus structured telemetry"
      ]
    },
    batteries: {
      name: "Batteries System — go-batterie-php",
      initials: "BT",
      categories: "App · Web",
      cover: "assets/covers/batteries.jpg",
      previews: [
        "assets/previews/batteries-1.jpg",
        "assets/previews/batteries-2.jpg"
      ],
      links: { web: "demos/go-batterie/index.html" },
      info: "A web platform for mobile battery sales with a car-delivery service: branded battery catalog, vehicle search, cart and WhatsApp ordering, backed by a PHP API and a protected admin panel.",
      details: [
        "Frontend: semantic HTML, responsive CSS, vanilla JavaScript",
        "Backend: PHP API with authenticated admin routes",
        "Data: JSON storage with atomic writes and locking",
        "Security: secrets isolated in an ignored config.local.php"
      ]
    },
    marwen: {
      name: "Marwen Oueslati Photography",
      initials: "MO",
      categories: "Web · Media",
      cover: "assets/covers/marwen.jpg",
      previews: [
        "assets/previews/marwen-1.jpg",
        "assets/previews/marwen-2.jpg",
        "assets/previews/marwen-3.jpg"
      ],
      links: { web: "demos/marwen-photography/index.html" },
      info: "A promotional photography portfolio and booking showcase for a photographer: hero slideshow, photo and video galleries, and an inquiry form — backed by a PHP/JSON backend with an admin panel."
    },
    friends: {
      name: "Friends of the Magical Tree (GEO Animation World)",
      initials: "FT",
      categories: "Media",
      links: { youtube: "https://www.youtube.com/@GEO_ANIMATION_WORLD" },
      info: "GEO Animation World — a creative YouTube channel with original animated stories and the Friends of the Magical Tree series."
    }
  };

  const PLATFORMS = {
    webgl: {
      label: "WebGL",
      action: "Play in Browser",
      desc: "Runs directly in your browser — no install required."
    },
    apk: {
      label: "Android APK",
      action: "Download APK",
      desc: "Install the Android package on any compatible device."
    },
    windows: {
      label: "Windows",
      action: "Download for Windows",
      desc: "Standalone Windows build (x64)."
    },
    web: {
      label: "Web",
      action: "Open Website",
      desc: "Live web application."
    },
    youtube: {
      label: "YouTube",
      action: "Watch on YouTube",
      desc: "Video series available on YouTube."
    },
    architecture: {
      label: "Architecture",
      action: "Explore Architecture",
      desc: "How the system is designed under the hood."
    },
    demo: {
      label: "Demo",
      action: "Open Demo",
      desc: "Interactive demonstration of the system."
    },
    details: {
      label: "Details",
      action: "View Details",
      desc: "Technical breakdown of the project."
    }
  };

  const GITHUB_PROFILE = "https://github.com/ghaithhg-prog";

  /* --------------------------------------------------------------- helpers */

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------- theme toggle */

  const THEME_KEY = "mgg-theme";
  const themeButtons = $$("[data-theme-toggle]");
  const themeMeta = $("#meta-theme-color");

  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme, persist = true) {
    const isLight = theme === "light";
    if (isLight) {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    if (themeMeta) {
      themeMeta.setAttribute("content", isLight ? "#f4f7fc" : "#090d16");
    }
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isLight));
      if (btn.classList.contains("theme-toggle")) {
        btn.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      }
      const label = $("[data-theme-label]", btn);
      if (label) label.textContent = isLight ? "Light" : "Dark";
    });
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
      } catch (e) {}
    }
    document.dispatchEvent(new CustomEvent("mgg:themechange", { detail: { theme: isLight ? "light" : "dark" } }));
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(getTheme() === "light" ? "dark" : "light", true);
    });
  });

  applyTheme(getTheme(), false);

  /* --------------------------------------------------------- project covers */

  function initProjectCovers() {
    $$(".project-card").forEach((card) => {
      const id = card.dataset.project;
      const visual = $(".card-visual", card);
      if (!id || !visual) return;

      const project = PROJECTS[id] || {};
      const coverSrc = project.cover || card.dataset.cover || "";
      if (!coverSrc) return;

      const img = document.createElement("img");
      img.className = "card-cover";
      img.alt = `${project.name || id} cover artwork`;
      img.loading = "lazy";
      img.decoding = "async";

      img.addEventListener("load", () => {
        visual.classList.add("has-cover");
      });
      img.addEventListener("error", () => {
        visual.classList.remove("has-cover");
        img.remove();
      });

      visual.prepend(img);
      img.src = coverSrc;
    });
  }

  initProjectCovers();

  /* ------------------------------------------------ Steam-style hover previews */

  function initHoverPreviews() {
    const SLIDE_DURATION = 1900;

    $$(".project-card").forEach((card) => {
      const id = card.dataset.project;
      const visual = $(".card-visual", card);
      const project = PROJECTS[id] || {};
      const videoSrc = project.video || card.dataset.previewVideo || "";
      const previewList = Array.isArray(project.previews) ? project.previews.filter(Boolean) : [];
      if (!visual || (!videoSrc && !previewList.length)) return;

      let layer = null;
      let badge = null;
      let progressWrap = null;
      let videoEl = null;
      let slides = [];
      let segs = [];
      let timer = 0;
      let hovered = false;
      let current = 0;

      function ensureLayer() {
        if (layer) return;

        layer = document.createElement("div");
        layer.className = "card-preview-layer";
        layer.setAttribute("aria-hidden", "true");

        badge = document.createElement("span");
        badge.className = "card-preview-badge";
        badge.textContent = videoSrc ? "Video" : "Preview";

        if (videoSrc) {
          videoEl = document.createElement("video");
          videoEl.className = "card-preview-video";
          videoEl.src = videoSrc;
          videoEl.muted = true;
          videoEl.loop = true;
          videoEl.playsInline = true;
          videoEl.preload = "metadata";
          videoEl.addEventListener("canplay", () => {
            if (!hovered) return;
            videoEl.classList.add("is-active");
            visual.classList.add("is-previewing");
            videoEl.play().catch(() => {});
          });
          layer.appendChild(videoEl);
        } else {
          progressWrap = document.createElement("div");
          progressWrap.className = "card-progress";
          progressWrap.style.setProperty("--preview-duration", `${SLIDE_DURATION}ms`);

          slides = previewList.map((src) => {
            const img = document.createElement("img");
            img.className = "card-preview-slide";
            img.alt = "";
            img.decoding = "async";
            img.src = src;
            layer.appendChild(img);

            const seg = document.createElement("span");
            seg.className = "card-progress-seg";
            const fill = document.createElement("span");
            fill.className = "card-progress-fill";
            seg.appendChild(fill);
            progressWrap.appendChild(seg);
            return img;
          });
          segs = Array.from(progressWrap.children);
        }

        visual.appendChild(layer);
        visual.appendChild(badge);
        if (progressWrap) visual.appendChild(progressWrap);
      }

      function showSlide(index) {
        current = index % slides.length;
        slides.forEach((img, idx) => {
          img.classList.remove("is-active");
          if (idx === current) {
            void img.offsetWidth;
            img.classList.add("is-active");
          }
        });
        segs.forEach((seg, idx) => {
          seg.classList.remove("is-active", "is-done");
          if (idx < current) {
            seg.classList.add("is-done");
          } else if (idx === current) {
            void seg.offsetWidth;
            seg.classList.add("is-active");
          }
        });
      }

      function startSlideshow() {
        const firstImg = slides[0];
        if (!firstImg) return;

        const begin = () => {
          if (!hovered) return;
          visual.classList.add("is-previewing");
          showSlide(0);
          clearInterval(timer);
          if (slides.length > 1) {
            timer = setInterval(() => {
              if (!hovered) return;
              showSlide(current + 1);
            }, SLIDE_DURATION);
          }
        };

        if (firstImg.complete && firstImg.naturalWidth > 0) {
          begin();
        } else {
          firstImg.addEventListener("load", begin, { once: true });
        }
      }

      card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        hovered = true;
        ensureLayer();
        if (videoEl) {
          if (videoEl.readyState >= 2) {
            videoEl.classList.add("is-active");
            visual.classList.add("is-previewing");
            videoEl.play().catch(() => {});
          } else {
            videoEl.load();
          }
        } else {
          startSlideshow();
        }
      });

      card.addEventListener("pointerleave", () => {
        hovered = false;
        clearInterval(timer);
        visual.classList.remove("is-previewing");
        if (videoEl) {
          videoEl.pause();
          videoEl.currentTime = 0;
          videoEl.classList.remove("is-active");
        }
        slides.forEach((img) => img.classList.remove("is-active"));
        segs.forEach((seg) => seg.classList.remove("is-active", "is-done"));
      });
    });
  }

  initHoverPreviews();

  /* ------------------------------------------------ filtering + live search */

  const grid = $("#projects-grid");
  const cards = $$(".project-card", grid);
  const filters = $$(".filter");
  const searchInput = $("#project-search");
  const searchBox = searchInput ? searchInput.closest(".search-box") : null;
  const searchClear = $("#search-clear");
  const heroSearchForm = $("#hero-search-form");
  const heroSearchInput = $("#hero-search");
  const heroSearchClear = $("#hero-search-clear");
  const heroSearchHint = $("#hero-search-hint");
  const navSearchForm = $("#nav-search-form");
  const navSearchInput = $("#nav-search");
  const navSearchClear = $("#nav-search-clear");
  const projectsSection = $("#projects");
  const statusEl = $("#projects-status");
  const emptyState = $("#projects-empty");
  const emptyDesc = $("#projects-empty-desc");
  const emptyClear = $("#empty-clear");

  let activeFilter = "all";
  let searchQuery = "";

  const FILTER_LABELS = {
    all: "All",
    games: "Games",
    apps: "Apps & Tools",
    media: "Web & Media"
  };

  // Precompute searchable text per card (title, description, tags, platforms, metadata)
  const cardIndex = new Map();
  cards.forEach((card) => {
    const id = card.dataset.project;
    const project = PROJECTS[id] || {};
    const parts = [
      $("h3", card)?.textContent || "",
      $("p", card)?.textContent || "",
      $(".card-cat", card)?.textContent || "",
      card.dataset.tags || "",
      card.dataset.categories || "",
      ...$$(".pbadge", card).map((el) => el.textContent),
      ...$$(".card-tags li", card).map((el) => el.textContent),
      ...$$(".chip", card).map((el) => el.textContent),
      project.info || "",
      ...(project.architecture || []),
      ...(project.details || [])
    ];
    cardIndex.set(card, parts.join(" ").toLowerCase());
  });

  function matchesCategory(card, filter) {
    if (filter === "all") return true;
    const categories = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
    return categories.includes(filter);
  }

  function matchesSearch(card, tokens) {
    if (!tokens.length) return true;
    const haystack = cardIndex.get(card) || "";
    return tokens.every((token) => haystack.includes(token));
  }

  function updateCounts(tokens) {
    const counts = { all: 0, games: 0, apps: 0, media: 0 };
    cards.forEach((card) => {
      if (!matchesSearch(card, tokens)) return;
      counts.all++;
      const categories = (card.dataset.categories || "").split(/\s+/).filter(Boolean);
      categories.forEach((cat) => {
        if (Object.prototype.hasOwnProperty.call(counts, cat)) counts[cat]++;
      });
    });

    Object.entries(counts).forEach(([key, count]) => {
      const badge = $(`[data-count-for="${key}"]`);
      if (badge) badge.textContent = String(count);
    });
  }

  function applyProjectsFilter() {
    const rawQuery = searchQuery.trim();
    const tokens = rawQuery ? rawQuery.toLowerCase().split(/\s+/).filter(Boolean) : [];
    let visible = 0;

    cards.forEach((card) => {
      const wasHidden = card.classList.contains("is-hidden");
      const show = matchesCategory(card, activeFilter) && matchesSearch(card, tokens);
      if (show) visible++;

      if (show) {
        card.classList.remove("is-hidden");
        card.removeAttribute("aria-hidden");
        card.classList.add("is-visible");
        if (wasHidden && !reduceMotion) {
          card.style.animation = "none";
          void card.offsetWidth;
          card.style.animation = "";
        }
      } else {
        card.classList.add("is-hidden");
        card.setAttribute("aria-hidden", "true");
      }
    });

    updateCounts(tokens);

    if (searchClear) searchClear.hidden = rawQuery.length === 0;
    if (searchBox) searchBox.classList.toggle("has-query", rawQuery.length > 0);
    if (heroSearchClear) heroSearchClear.hidden = rawQuery.length === 0;
    if (navSearchClear) navSearchClear.hidden = rawQuery.length === 0;
    if (heroSearchHint) {
      heroSearchHint.hidden = rawQuery.length === 0;
      if (rawQuery.length > 0) {
        heroSearchHint.textContent = visible === 0
          ? "No matching projects — view results ↓"
          : `${visible} matching ${visible === 1 ? "project" : "projects"} — view results ↓`;
      }
    }

    if (statusEl) {
      if (rawQuery && activeFilter !== "all") {
        statusEl.innerHTML = `Showing <strong>${visible}</strong> of ${cards.length} projects in <strong>${FILTER_LABELS[activeFilter]}</strong>`;
      } else if (rawQuery) {
        statusEl.innerHTML = `Showing <strong>${visible}</strong> of ${cards.length} matching projects`;
      } else if (activeFilter !== "all") {
        statusEl.innerHTML = `Showing <strong>${visible}</strong> projects in <strong>${FILTER_LABELS[activeFilter]}</strong>`;
      } else {
        statusEl.innerHTML = `Showing <strong>${visible}</strong> of <span>${cards.length}</span> projects`;
      }
    }

    if (emptyState) {
      emptyState.hidden = visible !== 0;
      if (visible === 0 && emptyDesc) {
        if (rawQuery && activeFilter !== "all") {
          emptyDesc.textContent = `No projects in "${FILTER_LABELS[activeFilter]}" matched "${rawQuery}".`;
        } else if (rawQuery) {
          emptyDesc.textContent = `No projects matched "${rawQuery}". Try another name, tag, or tech stack.`;
        } else {
          emptyDesc.textContent = `No projects found in "${FILTER_LABELS[activeFilter]}".`;
        }
      }
      if (emptyClear) {
        emptyClear.textContent = rawQuery && activeFilter !== "all"
          ? "Reset search & filters"
          : rawQuery
            ? "Clear search"
            : "Show all projects";
      }
    }

    filters.forEach((btn) => {
      const active = btn.dataset.filter === activeFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      applyProjectsFilter();
    });
  });

  function setSearchQuery(value, source) {
    searchQuery = value;
    if (searchInput && source !== searchInput) searchInput.value = value;
    if (heroSearchInput && source !== heroSearchInput) heroSearchInput.value = value;
    if (navSearchInput && source !== navSearchInput) navSearchInput.value = value;
    applyProjectsFilter();
  }

  function scrollToProjects() {
    if (!projectsSection) return;
    projectsSection.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }

  function wireSearchInput(inputEl, clearEl, onInputExtra) {
    if (!inputEl) return;
    inputEl.addEventListener("input", () => {
      setSearchQuery(inputEl.value, inputEl);
      if (onInputExtra) onInputExtra(inputEl.value);
    });
    inputEl.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (inputEl.value) {
        setSearchQuery("", null);
      } else {
        inputEl.blur();
      }
    });
    if (clearEl) {
      clearEl.addEventListener("mousedown", (event) => {
        // Prevent input blur before click registers (important when input width transitions on focus)
        event.preventDefault();
      });
      clearEl.addEventListener("click", () => {
        setSearchQuery("", null);
        inputEl.focus();
      });
    }
  }

  wireSearchInput(searchInput, searchClear);
  wireSearchInput(heroSearchInput, heroSearchClear);
  wireSearchInput(navSearchInput, navSearchClear, (val) => {
    const mobileDrawerOpen = $("#primary-nav")?.classList.contains("is-open");
    if (!mobileDrawerOpen && val.trim() && projectsSection) {
      const topThreshold = projectsSection.getBoundingClientRect().top;
      if (topThreshold > window.innerHeight * 0.45) {
        scrollToProjects();
      }
    }
  });

  if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (heroSearchInput) setSearchQuery(heroSearchInput.value, heroSearchInput);
      scrollToProjects();
    });
  }

  if (navSearchForm) {
    navSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (navSearchInput) setSearchQuery(navSearchInput.value, navSearchInput);
      const mobileNav = $("#primary-nav");
      const toggleBtn = $("#nav-toggle");
      if (mobileNav && mobileNav.classList.contains("is-open")) {
        mobileNav.classList.remove("is-open");
        if (toggleBtn) {
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.setAttribute("aria-label", "Open menu");
        }
      }
      scrollToProjects();
    });
  }

  $$(".quick-tag").forEach((tagBtn) => {
    tagBtn.addEventListener("click", () => {
      const term = tagBtn.dataset.searchTerm || tagBtn.textContent.trim();
      setSearchQuery(term, null);
      scrollToProjects();
    });
  });

  if (emptyClear) {
    emptyClear.addEventListener("click", () => {
      activeFilter = "all";
      setSearchQuery("", null);
      if (searchInput) searchInput.focus();
    });
  }

  // Quick filters in the top navigation: the anchor href (#projects) handles
  // the smooth scroll, this activates the matching filter tab seamlessly.
  $$("[data-quick-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      activeFilter = link.dataset.quickFilter || "all";
      applyProjectsFilter();
    });
  });

  // "/" shortcut to jump to project search
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable) return;
    if (!searchInput || modal.classList.contains("is-open")) return;
    event.preventDefault();
    searchInput.focus({ preventScroll: true });
    searchInput.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
  });

  applyProjectsFilter();

  /* ----------------------------------------------------------------- modal */

  const modal = $("#platform-modal");
  const modalCard = $(".modal-card", modal);
  const modalIcon = $("#modal-icon");
  const modalStatus = $("#modal-status");
  const modalTitle = $("#modal-title");
  const modalDesc = $("#modal-desc");
  const modalMeta = $("#modal-meta");
  const modalActions = $("#modal-actions");

  let lastFocused = null;

  function openModal(card, platformKey) {
    const id = card.dataset.project;
    const project = PROJECTS[id];
    const platform = PLATFORMS[platformKey];
    if (!project || !platform) return;

    lastFocused = document.activeElement;

    // clear any previously injected info list
    const oldList = $(".modal-list", modal);
    if (oldList) oldList.remove();

    modalIcon.textContent = project.initials;
    modalTitle.textContent = `${project.name} — ${platform.label}`;

    const hasInfoList = (platformKey === "architecture" && project.architecture) ||
                        (platformKey === "details" && project.details);
    const infoList = platformKey === "architecture" ? project.architecture
                   : platformKey === "details" ? project.details
                   : null;

    modalDesc.textContent = hasInfoList ? platform.desc : project.info;

    // meta chips
    modalMeta.innerHTML = "";
    const chips = [project.categories, platform.label];
    chips.forEach((text) => {
      const span = document.createElement("span");
      span.textContent = text;
      modalMeta.appendChild(span);
    });

    // actions
    modalActions.innerHTML = "";
    const url = project.links ? project.links[platformKey] : null;

    if (hasInfoList) {
      // informational modal: list the technical points
      modalStatus.textContent = "Overview";
      modalStatus.classList.add("is-live");
      modalDesc.textContent = platform.desc;

      const list = document.createElement("ul");
      list.className = "modal-list";
      infoList.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      modalDesc.insertAdjacentElement("afterend", list);
    } else if (url) {
      modalStatus.textContent = "Available";
      modalStatus.classList.add("is-live");

      const primary = document.createElement("a");
      primary.className = "btn btn-primary";
      primary.href = url;
      primary.target = "_blank";
      primary.rel = "noopener noreferrer";
      primary.textContent = platform.action;
      modalActions.appendChild(primary);
    } else {
      modalStatus.textContent = "In development";
      modalStatus.classList.remove("is-live");

      const soon = document.createElement("button");
      soon.className = "btn btn-primary";
      soon.setAttribute("aria-disabled", "true");
      soon.textContent = "Build coming soon";
      modalActions.appendChild(soon);
    }

    const gh = document.createElement("a");
    gh.className = "btn btn-ghost";
    gh.href = GITHUB_PROFILE;
    gh.target = "_blank";
    gh.rel = "noopener noreferrer";
    gh.textContent = "Follow on GitHub";
    modalActions.appendChild(gh);

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCard.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // remove dynamically injected info list
    const injected = $(".modal-list", modal);
    if (injected) injected.remove();
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  grid.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    const card = chip.closest(".project-card");
    if (card) openModal(card, chip.dataset.platform);
  });

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close")) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  /* --------------------------------------------------------- header + nav */

  const header = $("#site-header");
  const nav = $("#primary-nav");
  const navToggle = $("#nav-toggle");
  const navLinks = $$(".nav-link");
  const sections = $$("main section[id]");

  function onScrollHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  function closeMobileNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    if (!header.contains(event.target)) closeMobileNav();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open") && !modal.classList.contains("is-open")) {
      closeMobileNav();
      navToggle.focus();
    }
  });

  // scroll-spy
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            // Quick-filter shortcuts share #projects as their href, so they
            // must not be treated as scroll-spy targets.
            if (link.dataset.quickFilter) return;
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ------------------------------------------------------------ reveal */

  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------- back to top */

  const toTop = $("#to-top");

  function onScrollTop() {
    toTop.classList.toggle("is-visible", window.scrollY > 520);
  }

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScrollHeader();
      onScrollTop();
      ticking = false;
    });
  }, { passive: true });

  onScrollHeader();
  onScrollTop();

  /* ------------------------------------------------------------ pointer glow */

  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    $$(".service-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    });
  }

  /* -------------------------------------------------------------- particles */

  const canvas = $("#particles");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dots = [];
    let raf = 0;

    const DARK_COLORS = ["0, 240, 255", "139, 92, 246", "125, 211, 252"];
    const LIGHT_COLORS = ["2, 132, 199", "109, 40, 217", "37, 99, 235"];
    const palette = () => (getTheme() === "light" ? LIGHT_COLORS : DARK_COLORS);

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colors = palette();
      const count = Math.min(70, Math.round((width * height) / 22000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.6 + 0.5,
        c: colors[Math.floor(Math.random() * colors.length)]
      }));
    }

    document.addEventListener("mgg:themechange", () => {
      const colors = palette();
      dots.forEach((d, idx) => {
        d.c = colors[idx % colors.length];
      });
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < -20) d.x = width + 20;
        if (d.x > width + 20) d.x = -20;
        if (d.y < -20) d.y = height + 20;
        if (d.y > height + 20) d.y = -20;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${d.c}, 0.55)`;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const o = dots[j];
          const dx = d.x - o.x;
          const dy = d.y - o.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(o.x, o.y);
            ctx.strokeStyle = `rgba(${d.c}, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    draw();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 180);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        cancelAnimationFrame(raf);
        draw();
      }
    });
  }
})();
