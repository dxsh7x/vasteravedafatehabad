/* ==========================================================================
   VastraVeda Boutique — Fatehabad | Interactive Logic
   ========================================================================== */

const BOUTIQUE = {
  name: 'VastraVeda Boutique',
  phoneDisplay: '+91 89018 92770',
  phoneDigits: '918901892770',
  instagram: 'vasteraveda_fatehabad',
  location: 'Near: Bal Bharti Senior Secondary School, Situated in Aggarwal Colony, Fatehabad, Haryana',
};

const COLLECTIONS = [
  {
    id: 'vv-bridal-01',
    title: 'Rajwada Crimson Zardozi Lehenga',
    category: 'bridal',
    categoryLabel: 'Bridal Couture',
    badge: 'Signature Bridal',
    price: 'Bespoke • On Consultation',
    fabric: 'Micro Velvet & Pure Organza',
    craft: 'Hand Zardozi, Dabka & Resham',
    image: 'assets/collection-bridal.jpg',
    description:
      'A regal deep-crimson bridal lehenga hand-embroidered with antique gold zardozi motifs, paired with a double-drape organza dupatta.',
  },
  {
    id: 'vv-suit-02',
    title: 'Noor Ivory & Champagne Anarkali',
    category: 'suits',
    categoryLabel: 'Designer Suits',
    badge: 'Trousseau Edit',
    price: 'Made to Measure',
    fabric: 'Pure Chanderi Silk & Organza',
    craft: 'Delicate Tilla & Scalloped Border',
    image: 'assets/collection-anarkali.jpg',
    description:
      'Fluid floor-length ivory Anarkali tailored with a sculpted bodice, golden needlework yoke, and sheer hand-scalloped dupatta.',
  },
  {
    id: 'vv-saree-03',
    title: 'Shyamala Midnight Banarasi Saree',
    category: 'sarees',
    categoryLabel: 'Sarees & Drapes',
    badge: 'Handloom Heritage',
    price: 'Custom Blouse Included',
    fabric: 'Pure Katan Banarasi Silk',
    craft: 'Antique Metallic Zari Weave',
    image: 'assets/collection-saree.jpg',
    description:
      'Lustrous obsidian-black Banarasi silk saree woven with intricate gold zari pallu and tailored with a custom-fitted designer blouse.',
  },
  {
    id: 'vv-festive-04',
    title: 'Panna Emerald Gota Patti Sharara',
    category: 'festive',
    categoryLabel: 'Festive Sharara',
    badge: 'Mehendi & Sangeet',
    price: 'Made to Measure',
    fabric: 'Pure Georgette & Raw Silk',
    craft: 'Rajasthani Gota Patti & Mirror',
    image: 'assets/collection-sharara.jpg',
    description:
      'Vibrant emerald green flared sharara ensemble finished with antique gold gota patti borders and lightweight festive shimmer.',
  },
  {
    id: 'vv-tailor-05',
    title: 'Atelier Zardozi Bridal Blouse',
    category: 'tailoring',
    categoryLabel: 'Bespoke Blouses',
    badge: 'Precision Fit',
    price: 'Custom Stitching',
    fabric: 'Raw Silk / Velvet',
    craft: 'Custom Maggam & Tassel Finish',
    image: 'assets/atelier-craft.jpg',
    description:
      'Precision-drafted bridal and designer saree blouses with padded structure, deep back-neck artistry, and hand-beaded latkans.',
  },
  {
    id: 'vv-bridal-06',
    title: 'Velvet Reception Couture Trousseau',
    category: 'bridal',
    categoryLabel: 'Bridal Couture',
    badge: 'Limited Atelier',
    price: 'Bespoke • On Consultation',
    fabric: 'Pure Silk Velvet',
    craft: 'Multi-Layer Kalidar & Zardozi',
    image: 'assets/collection-bridal.jpg',
    description:
      'Dramatic evening reception couture customized to your shade palette and fitted through dedicated trials at our Aggarwal Colony studio.',
  },
];

// State
const WISHLIST_KEY = 'vastraveda_wishlist_v1';
let wishlist = loadWishlist();
let activeCategory = 'all';
let searchTerm = '';
let activeQuickViewId = null;

function loadWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function buildWhatsAppUrl(text) {
  return `https://wa.me/${BOUTIQUE.phoneDigits}?text=${encodeURIComponent(text)}`;
}

// Preloader
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  setTimeout(() => preloader.classList.add('is-hidden'), 750);
});

// DOM Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  initCursorAura();
  initHeroSwitcher();
  initNavigation();
  renderCollection();
  initCollectionFilters();
  initWishlistDrawer();
  initQuickView();
  initAtelierConfigurator();
  initCopyPhone();
  initBookingForm();
  initRevealObserver();

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function initScrollEffects() {
  const progressEl = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressEl) progressEl.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initCursorAura() {
  const aura = document.getElementById('cursorAura');
  if (!aura || !window.matchMedia('(hover: hover)').matches) return;

  window.addEventListener('pointermove', (e) => {
    aura.style.opacity = '1';
    aura.style.left = `${e.clientX}px`;
    aura.style.top = `${e.clientY}px`;
  });
}

function initHeroSwitcher() {
  const mainImg = document.getElementById('heroMainImg');
  const captionTag = document.getElementById('heroCaptionTag');
  const buttons = document.querySelectorAll('.hero-switch-btn');
  if (!mainImg || !buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const nextSrc = btn.dataset.heroImg;
      const nextTag = btn.dataset.heroTag;

      mainImg.style.opacity = '0.35';
      setTimeout(() => {
        mainImg.src = nextSrc;
        if (captionTag && nextTag) captionTag.textContent = nextTag;
        mainImg.style.opacity = '1';
      }, 170);
    });
  });
}

function initNavigation() {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileClose = document.getElementById('mobileMenuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const closeAllDrawers = () => {
    mobileDrawer?.classList.remove('open');
    mobileDrawer?.setAttribute('aria-hidden', 'true');
    mobileBtn?.setAttribute('aria-expanded', 'false');
    document.getElementById('wishlistDrawer')?.classList.remove('open');
    document.getElementById('wishlistDrawer')?.setAttribute('aria-hidden', 'true');
    backdrop?.classList.remove('show');
  };

  mobileBtn?.addEventListener('click', () => {
    mobileDrawer?.classList.add('open');
    mobileDrawer?.setAttribute('aria-hidden', 'false');
    mobileBtn.setAttribute('aria-expanded', 'true');
    backdrop?.classList.add('show');
  });

  mobileClose?.addEventListener('click', closeAllDrawers);
  backdrop?.addEventListener('click', closeAllDrawers);
  mobileLinks.forEach((link) => link.addEventListener('click', closeAllDrawers));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllDrawers();
      closeQuickView();
    }
  });
}

// Collection Rendering & Filtering
function getFilteredCollections() {
  return COLLECTIONS.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.craft.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });
}

function renderCollection() {
  const grid = document.getElementById('collectionGrid');
  const emptyMsg = document.getElementById('emptyCollectionMsg');
  if (!grid) return;

  const items = getFilteredCollections();
  if (emptyMsg) emptyMsg.hidden = items.length > 0;

  grid.innerHTML = items
    .map((item) => {
      const isSaved = wishlist.includes(item.id);
      const waText = `Hello VastraVeda Boutique! I am interested in "${item.title}" (${item.categoryLabel}). Please share customization details.`;
      return `
        <article class="outfit-card">
          <div class="outfit-card__media">
            <img src="${item.image}" alt="${item.title}" loading="lazy" />
            <span class="outfit-card__badge">${item.badge}</span>
            <button
              type="button"
              class="outfit-card__wish ${isSaved ? 'saved' : ''}"
              data-wish-id="${item.id}"
              aria-label="${isSaved ? 'Remove from Lookbook' : 'Save to Lookbook'}"
              title="${isSaved ? 'Saved in Lookbook' : 'Save to Lookbook'}"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
          <div class="outfit-card__body">
            <span class="outfit-card__cat">${item.categoryLabel}</span>
            <h3 class="outfit-card__title">${item.title}</h3>
            <p class="outfit-card__meta">${item.fabric} &bull; ${item.craft}</p>
            <div class="outfit-card__footer">
              <span class="outfit-card__price">${item.price}</span>
              <div class="outfit-card__btns">
                <button type="button" class="mini-action-btn" data-qv-id="${item.id}">Details</button>
                <a
                  href="${buildWhatsAppUrl(waText)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mini-action-btn mini-action-btn--gold"
                >
                  Inquire
                </a>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-wish-id]').forEach((btn) => {
    btn.addEventListener('click', () => toggleWishlist(btn.dataset.wishId));
  });

  grid.querySelectorAll('[data-qv-id]').forEach((btn) => {
    btn.addEventListener('click', () => openQuickView(btn.dataset.qvId));
  });

  updateWishlistUI();
}

function initCollectionFilters() {
  const pills = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('collectionSearch');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.filter || 'all';
      renderCollection();
    });
  });

  searchInput?.addEventListener('input', (e) => {
    searchTerm = e.target.value || '';
    renderCollection();
  });
}

// Wishlist / Lookbook Drawer
function toggleWishlist(id) {
  const idx = wishlist.indexOf(id);
  if (idx >= 0) {
    wishlist.splice(idx, 1);
    showToast('Removed from your Lookbook');
  } else {
    wishlist.push(id);
    showToast('Saved to your VastraVeda Lookbook');
  }
  saveWishlist();
  renderCollection();
  if (activeQuickViewId === id) {
    syncQuickViewSaveButton(id);
  }
}

function updateWishlistUI() {
  const countEl = document.getElementById('wishlistCount');
  const listEl = document.getElementById('wishlistItems');
  const shareBtn = document.getElementById('shareWishlistBtn');

  if (countEl) countEl.textContent = String(wishlist.length);
  if (!listEl) return;

  const savedItems = COLLECTIONS.filter((item) => wishlist.includes(item.id));
  if (savedItems.length === 0) {
    listEl.innerHTML =
      '<p class="muted-note" style="text-align:center; padding: 2rem 0;">Your lookbook is empty. Tap the heart icon on any design to shortlist it here.</p>';
    if (shareBtn) shareBtn.disabled = true;
    return;
  }

  if (shareBtn) shareBtn.disabled = false;
  listEl.innerHTML = savedItems
    .map(
      (item) => `
      <div class="wish-item">
        <img src="${item.image}" alt="${item.title}" />
        <div class="wish-item__info">
          <h5>${item.title}</h5>
          <span>${item.categoryLabel}</span>
        </div>
        <button type="button" class="close-btn" data-remove-wish="${item.id}" aria-label="Remove">&times;</button>
      </div>
    `
    )
    .join('');

  listEl.querySelectorAll('[data-remove-wish]').forEach((btn) => {
    btn.addEventListener('click', () => toggleWishlist(btn.dataset.removeWish));
  });
}

function initWishlistDrawer() {
  const openBtn = document.getElementById('wishlistOpenBtn');
  const closeBtn = document.getElementById('wishlistCloseBtn');
  const drawer = document.getElementById('wishlistDrawer');
  const backdrop = document.getElementById('backdrop');
  const shareBtn = document.getElementById('shareWishlistBtn');

  openBtn?.addEventListener('click', () => {
    drawer?.classList.add('open');
    drawer?.setAttribute('aria-hidden', 'false');
    backdrop?.classList.add('show');
  });

  closeBtn?.addEventListener('click', () => {
    drawer?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
    backdrop?.classList.remove('show');
  });

  shareBtn?.addEventListener('click', () => {
    const savedItems = COLLECTIONS.filter((item) => wishlist.includes(item.id));
    if (!savedItems.length) {
      showToast('Save at least one design first');
      return;
    }
    const lines = savedItems.map((item, i) => `${i + 1}. ${item.title} (${item.categoryLabel})`).join('\n');
    const msg = `Hello VastraVeda Boutique, Fatehabad! Here is my shortlisted Lookbook:\n${lines}\n\nPlease share availability & appointment slots.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  });

  updateWishlistUI();
}

// Quick View Modal
function openQuickView(id) {
  const item = COLLECTIONS.find((c) => c.id === id);
  const modal = document.getElementById('quickViewModal');
  if (!item || !modal) return;

  activeQuickViewId = id;
  document.getElementById('qvImage').src = item.image;
  document.getElementById('qvImage').alt = item.title;
  document.getElementById('qvCategory').textContent = item.categoryLabel;
  document.getElementById('qvTitle').textContent = item.title;
  document.getElementById('qvPrice').textContent = item.price;
  document.getElementById('qvDesc').textContent = item.description;
  document.getElementById('qvFabric').textContent = item.fabric;
  document.getElementById('qvCraft').textContent = item.craft;

  const waLink = document.getElementById('qvWhatsApp');
  if (waLink) {
    waLink.href = buildWhatsAppUrl(
      `Hello VastraVeda Boutique! I would like to inquire about "${item.title}" (${item.fabric}).`
    );
  }

  syncQuickViewSaveButton(id);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function syncQuickViewSaveButton(id) {
  const btn = document.getElementById('qvSaveBtn');
  if (!btn) return;
  const saved = wishlist.includes(id);
  btn.textContent = saved ? 'Saved in Lookbook ✓' : 'Save to Lookbook';
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  activeQuickViewId = null;
  document.body.style.overflow = '';
}

function initQuickView() {
  const modal = document.getElementById('quickViewModal');
  const closeBtn = document.getElementById('qvClose');
  const saveBtn = document.getElementById('qvSaveBtn');

  closeBtn?.addEventListener('click', closeQuickView);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeQuickView();
  });
  saveBtn?.addEventListener('click', () => {
    if (activeQuickViewId) toggleWishlist(activeQuickViewId);
  });
}

// Bespoke Atelier Configurator
function initAtelierConfigurator() {
  const silWrap = document.getElementById('cfgSilhouette');
  const craftWrap = document.getElementById('cfgCraft');
  const timelineEl = document.getElementById('cfgTimeline');
  const measureEl = document.getElementById('cfgMeasure');
  const notesEl = document.getElementById('cfgNotes');
  const etaEl = document.getElementById('cfgEta');
  const summaryEl = document.getElementById('cfgSummaryText');
  const sendBtn = document.getElementById('sendCustomWhatsApp');

  if (!silWrap || !craftWrap) return;

  const getActiveChip = (container) => container.querySelector('.chip.active');

  const updateSummary = () => {
    const silChip = getActiveChip(silWrap);
    const craftChip = getActiveChip(craftWrap);
    const sil = silChip?.dataset.value || 'Bridal Lehenga';
    const days = silChip?.dataset.days || '10-14 Days';
    const craft = craftChip?.dataset.value || 'Hand Zardozi & Dabka';
    const timeline = timelineEl?.value || 'Standard Boutique Timeline';
    const measure = measureEl?.value || 'In-Boutique Trial (Aggarwal Colony)';
    const notes = notesEl?.value.trim();

    if (etaEl) {
      etaEl.textContent = timeline.includes('Express') ? 'Priority: 5-7 Days' : `Est. ${days}`;
    }

    if (summaryEl) {
      summaryEl.textContent = `${sil} • ${craft} • ${timeline} • ${measure}${notes ? ` • Notes: ${notes}` : ''}`;
    }
  };

  [silWrap, craftWrap].forEach((group) => {
    group.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        updateSummary();
      });
    });
  });

  [timelineEl, measureEl, notesEl].forEach((el) => {
    el?.addEventListener('input', updateSummary);
    el?.addEventListener('change', updateSummary);
  });

  sendBtn?.addEventListener('click', () => {
    const brief = summaryEl?.textContent || '';
    const msg = `Hello VastraVeda Boutique, Fatehabad!\nI would like to commission a custom outfit:\n${brief}\n\nPlease let me know available consultation timings.`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  });

  updateSummary();
}

// Copy Phone Number
function initCopyPhone() {
  const btn = document.getElementById('copyPhoneBtn');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(BOUTIQUE.phoneDisplay);
      showToast(`Copied ${BOUTIQUE.phoneDisplay}`);
    } catch {
      showToast(`Phone: ${BOUTIQUE.phoneDisplay}`);
    }
  });
}

// Appointment Booking Form & Digital Pass
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  const pass = document.getElementById('bookingPass');
  const dateInput = document.getElementById('visitDate');
  const resetBtn = document.getElementById('resetBookingBtn');
  const passWhatsAppBtn = document.getElementById('passWhatsAppBtn');

  if (!form || !pass) return;

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  let lastBookingMessage = '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName')?.value.trim();
    const phone = document.getElementById('clientPhone')?.value.trim();
    const date = dateInput?.value;
    const service = document.getElementById('serviceType')?.value;
    const note = document.getElementById('clientNote')?.value.trim();

    if (!name || !phone || !date) {
      showToast('Please fill in your name, phone number, and preferred date.');
      return;
    }

    const ref = `#VV-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('passRef').textContent = ref;
    document.getElementById('passGreeting').textContent = `Welcome, ${name}`;
    document.getElementById('passDetails').textContent = `${service} • Preferred Date: ${date} • Contact: ${phone}${note ? ` • Notes: ${note}` : ''}`;

    lastBookingMessage = `Hello VastraVeda Boutique! Appointment Request (${ref}):\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nPurpose: ${service}${note ? `\nNotes: ${note}` : ''}`;

    form.hidden = true;
    pass.hidden = false;
    showToast('Appointment pass generated! Send via WhatsApp to confirm.');
  });

  passWhatsAppBtn?.addEventListener('click', () => {
    if (lastBookingMessage) {
      window.open(buildWhatsAppUrl(lastBookingMessage), '_blank', 'noopener,noreferrer');
    }
  });

  resetBtn?.addEventListener('click', () => {
    form.reset();
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.value = today;
    }
    pass.hidden = true;
    form.hidden = false;
  });
}

// Scroll Reveal Observer (also reveals sections scrolled past during anchor jumps)
function initRevealObserver() {
  const els = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!els.length) return;

  const revealInOrAboveViewport = () => {
    const thresholdY = window.innerHeight * 0.96;
    els.forEach((el) => {
      if (el.classList.contains('revealed')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add('revealed');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => observer.observe(el));
  } else {
    els.forEach((el) => el.classList.add('revealed'));
  }

  window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealInOrAboveViewport, 60));
  revealInOrAboveViewport();
}
