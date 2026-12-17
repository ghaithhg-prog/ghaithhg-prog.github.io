/* ==========================================================================
   Marwen Oueslati — Photographe & Production Média
   Dynamic Frontend Application (PHP + JSON Backend)
   ========================================================================== */

const PORTFOLIO_BATCH_SIZE = 12;

let siteState = {
  settings: {
    whatsappNumber: '21625909708',
    phoneDisplay: '25 909 708',
    phoneIntl: '+216 25 909 708',
  },
  media: [],
  activeFilter: 'all',
  visibleCount: PORTFOLIO_BATCH_SIZE,
};

document.addEventListener('DOMContentLoaded', async () => {
  initPreloader();
  initHeaderAndNav();
  initScrollReveal();
  initServicePortals();
  initBookingForm();

  await loadDynamicSiteData();
});

/* 1. Preloader */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const hidePreloader = () => preloader.classList.add('is-hidden');

  if (document.readyState === 'complete') {
    setTimeout(hidePreloader, 350);
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 350), { once: true });
    setTimeout(hidePreloader, 1800);
  }
}

/* 2. Sticky Header & Mobile Drawer */
function initHeaderAndNav() {
  const header = document.getElementById('site-header');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  const toggleMobileMenu = (forceClose = false) => {
    if (!mobileMenu || !mobileBtn) return;
    const isHidden = mobileMenu.classList.contains('hidden');
    const shouldOpen = forceClose ? false : isHidden;

    mobileMenu.classList.toggle('hidden', !shouldOpen);
    mobileBtn.setAttribute('aria-expanded', String(shouldOpen));
    iconOpen?.classList.toggle('hidden', shouldOpen);
    iconClose?.classList.toggle('hidden', !shouldOpen);
  };

  mobileBtn?.addEventListener('click', () => toggleMobileMenu());
  mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMobileMenu(true)));
}

/* 3. Load Dynamic Site Data from PHP API */
async function loadDynamicSiteData() {
  let data = null;
  try {
    // Static showcase copy: read the exported JSON directly (no PHP backend).
    const res = await fetch('data/site-data.json', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json === 'object') {
        data = json;
      }
    }
  } catch {
    // Fallback if static
  }

  if (data) {
    if (data.settings) {
      siteState.settings = { ...siteState.settings, ...data.settings };
      applyDynamicSettings(siteState.settings);
    }
    if (Array.isArray(data.heroSlides) && data.heroSlides.length) {
      renderHeroSlides(data.heroSlides);
    }
    if (Array.isArray(data.aboutPortraits) && data.aboutPortraits.length) {
      renderAboutPortraits(data.aboutPortraits);
    }
    if (Array.isArray(data.media)) {
      siteState.media = data.media;
      renderPortfolioGrid();
      renderVideoGrid();
    }
  } else {
    // Fallback: initialize static DOM interactions
    initHeroSlider();
    initAboutPortraitSwitcher();
    bindPortfolioFilterEvents();
    bindLightboxEvents();
    initVideoTheater();
  }
}

/* 4. Apply Settings to DOM */
function applyDynamicSettings(s) {
  document.querySelectorAll('[data-setting]').forEach((el) => {
    const key = el.dataset.setting;
    if (key && s[key] !== undefined && s[key] !== '') {
      el.textContent = s[key];
    }
  });

  const cleanPhone = (s.whatsappNumber || '21625909708').replace(/\D+/g, '');
  document.querySelectorAll('[data-phone-link]').forEach((a) => {
    a.setAttribute('href', `tel:+${cleanPhone}`);
  });
  document.querySelectorAll('[data-wa-link]').forEach((a) => {
    a.setAttribute('href', `https://wa.me/${cleanPhone}`);
  });

  if (s.facebookUrl) {
    document.querySelectorAll('[data-fb-link]').forEach((a) => a.setAttribute('href', s.facebookUrl));
  }
  if (s.instagramUrl) {
    document.querySelectorAll('[data-ig-link]').forEach((a) => a.setAttribute('href', s.instagramUrl));
  }

  // About Bio paragraphs
  const bioContainer = document.getElementById('about-bio-container');
  if (bioContainer && s.aboutBio) {
    const paragraphs = s.aboutBio.split(/\n\s*\n/).filter((p) => p.trim() !== '');
    if (paragraphs.length) {
      bioContainer.innerHTML = paragraphs.map((p) => `<p>${escapeHtml(p.trim())}</p>`).join('');
    }
  }
}

/* 5. Dynamic Hero Slides */
function renderHeroSlides(slidesData) {
  const container = document.getElementById('hero-slides-container');
  const dotsContainer = document.getElementById('hero-dots-container');
  if (!container || !dotsContainer) {
    initHeroSlider();
    return;
  }

  const scrims = Array.from(container.querySelectorAll('.hero-scrim'));
  container.innerHTML = slidesData.map((slide, idx) => `
    <div class="hero-slide ${idx === 0 ? 'hero-slide-active opacity-100' : 'opacity-0'} absolute inset-0 transition-opacity duration-1000" data-slide="${idx}">
      <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.alt || 'Marwen Oueslati')}" class="w-full h-full object-cover object-center" />
    </div>
  `).join('');
  scrims.forEach((scrim) => container.appendChild(scrim));

  dotsContainer.innerHTML = `<span class="text-[11px] uppercase tracking-[0.2em] text-white/60 mr-2">Aperçu</span>` +
    slidesData.map((_, idx) => `
      <button type="button" class="hero-dot ${idx === 0 ? 'w-8 bg-gold' : 'w-4 bg-white/35 hover:bg-white/60'} h-1 rounded-full transition-all" data-target="${idx}" aria-label="Diapositive ${idx + 1}"></button>
    `).join('');

  initHeroSlider();
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length || !dots.length) return;

  let currentIndex = 0;
  if (window.__heroAutoTimer) clearInterval(window.__heroAutoTimer);

  const showSlide = (index) => {
    currentIndex = index;
    slides.forEach((slide, i) => {
      const isActive = i === index;
      slide.classList.toggle('opacity-100', isActive);
      slide.classList.toggle('opacity-0', !isActive);
      slide.classList.toggle('hero-slide-active', isActive);
    });
    dots.forEach((dot, i) => {
      const isActive = i === index;
      dot.classList.toggle('w-8', isActive);
      dot.classList.toggle('bg-gold', isActive);
      dot.classList.toggle('w-4', !isActive);
      dot.classList.toggle('bg-white/35', !isActive);
    });
  };

  const resetTimer = () => {
    if (window.__heroAutoTimer) clearInterval(window.__heroAutoTimer);
    window.__heroAutoTimer = setInterval(() => {
      showSlide((currentIndex + 1) % slides.length);
    }, 8000);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.target || 0));
      resetTimer();
    });
  });

  resetTimer();
}

/* 6. Scroll Reveal Animations */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* 7. Interactive Service Portal Cards */
function initServicePortals() {
  const cards = document.querySelectorAll('.service-portal-card');
  const quoteBtns = document.querySelectorAll('.service-quote-btn');
  const projectSelect = document.getElementById('project-type');

  cards.forEach((card) => {
    const activatePortal = () => {
      const targetFilter = card.dataset.targetFilter || 'all';
      activatePortfolioCategory(targetFilter);
      document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    card.addEventListener('click', activatePortal);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activatePortal();
      }
    });
  });

  quoteBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const serviceOpt = btn.dataset.serviceOption;
      if (projectSelect && serviceOpt) {
        projectSelect.value = serviceOpt;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function activatePortfolioCategory(filter) {
  siteState.activeFilter = filter || 'all';
  siteState.visibleCount = PORTFOLIO_BATCH_SIZE;

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((b) => {
    const isActive = (b.dataset.filter || 'all') === siteState.activeFilter;
    b.classList.toggle('active', isActive);
    b.classList.toggle('bg-charcoal', isActive);
    b.classList.toggle('text-white', isActive);
    b.classList.toggle('bg-ivory', !isActive);
    b.classList.toggle('text-charcoal/75', !isActive);
  });

  if (siteState.media.length) {
    renderPortfolioGrid();
  } else {
    document.querySelectorAll('.portfolio-item').forEach((item) => {
      const cats = (item.dataset.categories || '').split(/\s+/);
      const matches = siteState.activeFilter === 'all' || cats.includes(siteState.activeFilter);
      item.classList.toggle('is-hidden-filter', !matches);
    });
  }
}

/* 8. Scalable Portfolio Grid + Load More Pagination */
const CATEGORY_SLUG_MAP = {
  mariages: 'Mariages & Fêtes',
  corporate: 'Entreprises & Corporate',
  associations: 'Associations & Événements',
  tv: 'TV & Médias',
  portraits: 'Portraits & Artistique',
};

function getNormalizedCategories(item) {
  let raw = Array.isArray(item.categories) ? item.categories : (item.category ? [item.category] : ['mariages']);
  const labelToSlug = Object.fromEntries(Object.entries(CATEGORY_SLUG_MAP).map(([k, v]) => [v, k]));
  return Array.from(new Set(raw.map((c) => labelToSlug[c] || c).filter(Boolean)));
}

function sortMediaByFeaturedAndDate(list) {
  return [...list].sort((a, b) => {
    const pinDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (pinDiff !== 0) return pinDiff;
    const tA = a.createdAt ? Date.parse(a.createdAt) || 0 : 0;
    const tB = b.createdAt ? Date.parse(b.createdAt) || 0 : 0;
    return tB - tA;
  });
}

function renderPortfolioGrid() {
  const grid = document.getElementById('portfolio-grid');
  const loadMoreWrap = document.getElementById('portfolio-load-more-wrap');
  const loadMoreBtn = document.getElementById('portfolio-load-more-btn');
  const remainingBadge = document.getElementById('portfolio-remaining-badge');
  if (!grid) return;

  const images = sortMediaByFeaturedAndDate(siteState.media.filter((item) => item.type === 'image'));
  const filtered = images.filter((item) => {
    if (siteState.activeFilter === 'all') return true;
    return getNormalizedCategories(item).includes(siteState.activeFilter);
  });

  const visibleItems = filtered.slice(0, siteState.visibleCount);

  if (!visibleItems.length) {
    grid.innerHTML = '<p class="col-span-full text-center text-sm text-charcoal/55 py-12">Aucune photo dans cette catégorie pour le moment.</p>';
    loadMoreWrap?.classList.add('hidden');
    return;
  }

  grid.innerHTML = visibleItems.map((item) => {
    const cats = getNormalizedCategories(item);
    const catLabel = item.categoryLabel || cats.map((c) => CATEGORY_SLUG_MAP[c] || c).join(' • ');
    const projectBadge = item.project
      ? `<span class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-charcoal/80 backdrop-blur-md text-white text-[10px] font-medium tracking-wide opacity-0 group-hover:opacity-100 transition-opacity duration-300">${escapeHtml(item.project)}</span>`
      : '';
    const pinBadge = item.featured
      ? `<span class="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-gold/90 text-white text-[10px] font-semibold tracking-wider uppercase shadow-sm">À la une</span>`
      : '';

    return `
      <article class="portfolio-item group relative overflow-hidden rounded-xl bg-ivory cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
               data-categories="${escapeHtml(cats.join(' '))}"
               data-title="${escapeHtml(item.title || '')}"
               data-category-label="${escapeHtml(catLabel)}"
               data-project="${escapeHtml(item.project || '')}"
               data-src="${escapeHtml(item.src)}">
        <div class="relative aspect-[4/3] overflow-hidden bg-charcoal/5">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title || 'Portfolio Marwen Oueslati')}" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ${pinBadge}
          ${projectBadge}
        </div>
        <div class="p-5 flex items-center justify-between border-t border-charcoal/5">
          <div class="min-w-0 pr-3">
            <span class="text-[10px] font-semibold tracking-[0.2em] uppercase text-gold block truncate">${escapeHtml(catLabel)}</span>
            <h3 class="font-serif text-xl font-medium text-charcoal mt-0.5 truncate">${escapeHtml(item.title || '')}</h3>
          </div>
          <span class="w-9 h-9 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal/70 group-hover:bg-gold group-hover:border-gold group-hover:text-white transition-colors shrink-0">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" /></svg>
          </span>
        </div>
      </article>
    `;
  }).join('');

  if (filtered.length > siteState.visibleCount) {
    loadMoreWrap?.classList.remove('hidden');
    if (remainingBadge) {
      remainingBadge.textContent = `(${visibleItems.length} / ${filtered.length})`;
    }
    if (loadMoreBtn) {
      loadMoreBtn.onclick = () => {
        siteState.visibleCount += PORTFOLIO_BATCH_SIZE;
        renderPortfolioGrid();
      };
    }
  } else {
    loadMoreWrap?.classList.add('hidden');
  }

  bindPortfolioFilterEvents();
  bindLightboxEvents();
}

function bindPortfolioFilterEvents() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach((btn) => {
    btn.onclick = () => activatePortfolioCategory(btn.dataset.filter || 'all');
  });
}

function bindLightboxEvents() {
  const items = Array.from(document.querySelectorAll('.portfolio-item'));
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const titleEl = document.getElementById('lightbox-title');
  const catEl = document.getElementById('lightbox-cat');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!modal || !imgEl) return;

  let activeItems = [];
  let currentIdx = 0;

  const renderLightbox = () => {
    const item = activeItems[currentIdx];
    if (!item) return;
    imgEl.src = item.dataset.src || '';
    imgEl.alt = item.dataset.title || '';
    if (titleEl) {
      const proj = item.dataset.project ? ` — ${item.dataset.project}` : '';
      titleEl.textContent = (item.dataset.title || '') + proj;
    }
    if (catEl) catEl.textContent = item.dataset.categoryLabel || '';
  };

  const openLightbox = (clickedItem) => {
    activeItems = items.filter((it) => !it.classList.contains('is-hidden-filter'));
    currentIdx = Math.max(0, activeItems.indexOf(clickedItem));
    renderLightbox();
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const stepLightbox = (delta) => {
    if (!activeItems.length) return;
    currentIdx = (currentIdx + delta + activeItems.length) % activeItems.length;
    renderLightbox();
  };

  items.forEach((item) => {
    item.onclick = () => openLightbox(item);
  });

  if (closeBtn) closeBtn.onclick = closeLightbox;
  if (prevBtn) prevBtn.onclick = () => stepLightbox(-1);
  if (nextBtn) nextBtn.onclick = () => stepLightbox(1);

  if (!modal.dataset.bound) {
    modal.dataset.bound = 'true';
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
    let touchStartX = 0;
    modal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    modal.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) stepLightbox(diff > 0 ? -1 : 1);
    }, { passive: true });
  }
}

/* 9. Dynamic Video Showcase & Theater Modal */
function renderVideoGrid() {
  const grid = document.getElementById('video-grid');
  if (!grid) return;

  const videos = sortMediaByFeaturedAndDate(siteState.media.filter((item) => item.type === 'video'));
  if (!videos.length) {
    grid.innerHTML = '<p class="col-span-full text-center text-sm text-white/50 py-10">Aucune vidéo disponible pour le moment.</p>';
    return;
  }

  grid.innerHTML = videos.map((v) => `
    <div class="video-card group rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-gold/60 transition-all duration-500 cursor-pointer"
         data-video-src="${escapeHtml(v.src)}"
         data-video-title="${escapeHtml(v.title || '')}"
         data-video-category="${escapeHtml(v.categoryLabel || '')}">
      <div class="relative aspect-[9/14] sm:aspect-[4/5] bg-black overflow-hidden">
        <video class="video-preview w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" src="${escapeHtml(v.src)}#t=0.5" muted loop playsinline preload="metadata"></video>
        <div class="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/20 pointer-events-none"></div>
        <div class="absolute inset-0 flex items-center justify-center">
          <span class="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:bg-gold group-hover:border-gold group-hover:scale-110 transition-all duration-300">
            <svg class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </div>
        <div class="absolute top-4 left-4">
          <span class="px-3 py-1 rounded-full bg-charcoal/75 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-[0.18em] uppercase text-gold-light">
            ${escapeHtml(v.badge || v.categoryLabel || 'Vidéo')}
          </span>
        </div>
      </div>
      <div class="p-6">
        <p class="text-[11px] uppercase tracking-[0.2em] text-gold-light font-medium">${escapeHtml(v.categoryLabel || '')}</p>
        <h3 class="font-serif text-2xl font-medium text-white mt-1">${escapeHtml(v.title || '')}</h3>
      </div>
    </div>
  `).join('');

  initVideoTheater();
}

function initVideoTheater() {
  const cards = document.querySelectorAll('.video-card');
  const modal = document.getElementById('video-modal');
  const player = document.getElementById('theater-player');
  const titleEl = document.getElementById('video-modal-title');
  const catEl = document.getElementById('video-modal-cat');
  const closeBtn = document.getElementById('video-modal-close');

  if (!cards.length || !modal || !player) return;

  cards.forEach((card) => {
    const preview = card.querySelector('.video-preview');
    card.addEventListener('mouseenter', () => preview?.play().catch(() => {}));
    card.addEventListener('mouseleave', () => preview?.pause());
    card.addEventListener('click', () => {
      player.src = card.dataset.videoSrc || '';
      player.muted = false;
      if (titleEl) titleEl.textContent = card.dataset.videoTitle || '';
      if (catEl) catEl.textContent = card.dataset.videoCategory || '';
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      player.play().catch(() => {});
    });
  });

  if (!modal.dataset.bound) {
    modal.dataset.bound = 'true';
    const closeVideoModal = () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    closeBtn?.addEventListener('click', closeVideoModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeVideoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeVideoModal();
    });
  }
}

/* 10. Dynamic À Propos Portraits */
function renderAboutPortraits(portraits) {
  const mainPhoto = document.getElementById('about-main-photo');
  const grid = document.getElementById('about-thumbs-grid');
  if (mainPhoto && portraits[0]) {
    mainPhoto.src = portraits[0].src;
    mainPhoto.alt = portraits[0].alt || 'Marwen Oueslati';
  }
  if (grid) {
    grid.innerHTML = portraits.map((p, idx) => `
      <button type="button" class="about-thumb ${idx === 0 ? 'active border-gold' : 'border-transparent opacity-70 hover:opacity-100'} rounded-lg overflow-hidden aspect-square border-2 transition-all" data-src="${escapeHtml(p.src)}" aria-label="${escapeHtml(p.alt || 'Portrait')}">
        <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.alt || 'Portrait')}" loading="lazy" class="w-full h-full object-cover object-top" />
      </button>
    `).join('');
  }
  initAboutPortraitSwitcher();
}

function initAboutPortraitSwitcher() {
  const mainPhoto = document.getElementById('about-main-photo');
  const thumbs = document.querySelectorAll('.about-thumb');
  if (!mainPhoto || !thumbs.length) return;

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const newSrc = thumb.dataset.src;
      if (!newSrc) return;
      mainPhoto.style.opacity = '0.4';
      setTimeout(() => {
        mainPhoto.src = newSrc;
        mainPhoto.style.opacity = '1';
      }, 150);

      thumbs.forEach((t) => {
        const isActive = t === thumb;
        t.classList.toggle('border-gold', isActive);
        t.classList.toggle('border-transparent', !isActive);
        t.classList.toggle('opacity-70', !isActive);
      });
    });
  });
}

/* 11. Booking / Quote Form via AJAX POST to api.php + Dynamic WhatsApp */
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('client-name')?.value.trim() || '';
    const phone = document.getElementById('client-phone')?.value.trim() || '';
    const projectType = document.getElementById('project-type')?.value || '';
    const city = document.getElementById('project-city')?.value.trim() || '';
    const date = document.getElementById('project-date')?.value || '';
    const message = document.getElementById('project-message')?.value.trim() || '';

    if (!name || !phone) {
      feedback.className = 'rounded-xl p-4 text-sm bg-red-50 text-red-800 border border-red-200';
      feedback.textContent = 'Veuillez renseigner votre nom (ou organisme) ainsi que votre numéro de téléphone.';
      feedback.classList.remove('hidden');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      // Static showcase copy: build the WhatsApp confirmation locally instead
      // of posting to the PHP backend (not included in this demo).
      const cleanPhone = String(siteState.settings.whatsappNumber || '21625909708').replace(/\D+/g, '');
      const lines = [
        `Bonjour Marwen, je suis ${name}.`,
        `Téléphone : ${phone}`,
        projectType ? `Type de projet : ${projectType}` : '',
        city ? `Ville : ${city}` : '',
        date ? `Date souhaitée : ${date}` : '',
        message ? `Message : ${message}` : '',
      ].filter(Boolean);
      const data = {
        success: true,
        whatsappUrl: `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join('\n'))}`,
      };

      if (data.success && data.whatsappUrl) {
        feedback.className = 'rounded-xl p-5 text-sm bg-ivory text-charcoal border border-gold/40 space-y-3';
        feedback.innerHTML = `
          <p class="font-semibold text-charcoal">Merci ${escapeHtml(name)} ! Votre demande est prête.</p>
          <p class="text-charcoal/75 text-xs leading-relaxed">Envoyez-la directement sur WhatsApp pour une réponse immédiate :</p>
          <a href="${escapeHtml(data.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold tracking-wider uppercase transition-colors">
            <span>Confirmer sur WhatsApp</span>
          </a>
        `;
        feedback.classList.remove('hidden');
        form.reset();
      } else {
        feedback.className = 'rounded-xl p-4 text-sm bg-red-50 text-red-800 border border-red-200';
        feedback.textContent = data.error || 'Une erreur est survenue. Veuillez réessayer.';
        feedback.classList.remove('hidden');
      }
    } catch {
      feedback.className = 'rounded-xl p-4 text-sm bg-red-50 text-red-800 border border-red-200';
      feedback.textContent = 'Impossible de joindre le serveur. Appelez directement le ' + (siteState.settings.phoneDisplay || '25 909 708') + '.';
      feedback.classList.remove('hidden');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
