(function () {
  'use strict';

  const DB_KEY = 'cun_store_db_v2';
  const SESSION_KEY = 'cun_store_session_v2';
  const THEME_KEY = 'cun_store_theme_v1';
  const PRODUCT_COVERS = {
    'discord-nitro': { label: 'NITRO', sub: 'Discord Boost & Basic', bg: 'linear-gradient(135deg, #5865F2 0%, #3b44a8 100%)' },
    'spotify-premium': { label: 'SPOTIFY', sub: 'Nhạc chất lượng cao 320kbps', bg: 'linear-gradient(135deg, #1DB954 0%, #127a36 100%)' },
    'youtube-premium': { label: 'YOUTUBE', sub: 'Không quảng cáo • Phát nền', bg: 'linear-gradient(135deg, #FF0033 0%, #9e001f 100%)' },
    'netflix-premium': { label: 'NETFLIX 4K', sub: 'Ultra HD + HDR • Phụ đề Việt', bg: 'linear-gradient(135deg, #E50914 0%, #83040b 100%)' },
    'locket-gold': { label: 'LOCKET GOLD', sub: 'Mở khóa tính năng VIP', bg: 'linear-gradient(135deg, #F59E0B 0%, #B45309 100%)' },
    'canva-pro': { label: 'CANVA PRO', sub: 'Kho tài nguyên & Xóa nền AI', bg: 'linear-gradient(135deg, #00C4CC 0%, #7D2AE8 100%)' },
    'capcut-pro': { label: 'CAPCUT PRO', sub: 'Full hiệu ứng & Xuất 4K', bg: 'linear-gradient(135deg, #111827 0%, #0284C7 100%)' },
    'ai-tools': { label: 'CHATGPT / AI', sub: 'GPT Plus & Muse AI Token', bg: 'linear-gradient(135deg, #10A37F 0%, #065F46 100%)' },
    'gemini-office': { label: 'GEMINI & 365', sub: 'Google AI Pro & Office 365', bg: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)' },
    'photo-video-apps': { label: 'XINGTU / MEITU', sub: 'Wink • Meitu • Snow VIP', bg: 'linear-gradient(135deg, #EC4899 0%, #9D174D 100%)' }
  };

  function getProductCoverHtml(product) {
    if (product.image) {
      return `<div class="product-cover-wrap"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="product-cover-img" loading="lazy"></div>`;
    }
    const cov = PRODUCT_COVERS[product.id] || {
      label: product.name.toUpperCase(),
      sub: product.category,
      bg: 'linear-gradient(135deg, #2563eb 0%, #1e293b 100%)'
    };
    return `
      <div class="product-cover-wrap" style="background:${cov.bg}">
        <div class="product-cover-badge">${escapeHtml(product.badge)}</div>
        <div class="product-cover-title">${escapeHtml(cov.label)}</div>
        <div class="product-cover-sub">${escapeHtml(cov.sub)}</div>
      </div>`;
  }

  const defaultDb = () => ({
    users: {},
    deposits: [],
    orders: [],
    appliedAdjustments: []
  });

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function loadDb() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      const parsed = safeParse(raw, null);
      if (parsed && typeof parsed === 'object' && parsed.users) {
        return parsed;
      }
    } catch {
      // Ignore
    }
    return defaultDb();
  }

  function saveDb(db) {
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch {
      // Ignore
    }
  }

  function getSessionUsername() {
    try {
      return localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY) || '';
    } catch {
      return '';
    }
  }

  function setSessionUsername(username, remember) {
    try {
      if (remember) {
        localStorage.setItem(SESSION_KEY, username);
        sessionStorage.removeItem(SESSION_KEY);
      } else {
        sessionStorage.setItem(SESSION_KEY, username);
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore
    }
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore
    }
  }

  async function hashPassword(password) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const buf = new TextEncoder().encode('cs_salt_' + password);
        const hash = await crypto.subtle.digest('SHA-256', buf);
        return Array.from(new Uint8Array(hash))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch {
      // Fallback
    }
    let h = 2166136261;
    for (let i = 0; i < password.length; i++) {
      h ^= password.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return 'fb_' + (h >>> 0).toString(16);
  }

  function formatVnd(amount) {
    return Number(amount || 0).toLocaleString('vi-VN') + 'đ';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Đã sao chép ${label}: ${text}`, 'success'),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(`Đã sao chép ${label}: ${text}`, 'success');
    } catch {
      showToast('Không thể sao chép tự động.', 'warning');
    }
    ta.remove();
  }

  function fireConfetti() {
    if (typeof window.confetti === 'function') {
      window.confetti({ particleCount: 65, spread: 60, origin: { y: 0.65 } });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
    const btn = document.getElementById('themeToggleBtn');
    if (btn) {
      btn.textContent = theme === 'light' ? 'Chế độ Tối' : 'Chế độ Sáng';
    }
  }

  function initTheme() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      // Ignore
    }
    applyTheme(saved);
  }

  function getUserTotalDeposited(username) {
    if (state.currentUser && state.currentUser.username === username && typeof state.currentUser.totalDeposited === 'number') {
      return state.currentUser.totalDeposited;
    }
    return state.db.deposits
      .filter((d) => d.username === username && d.status === 'Thành công')
      .reduce((sum, d) => sum + Math.max(0, Number(d.amount || 0)), 0);
  }

  function getVipDiscountPercent(totalDeposited) {
    const total = Number(totalDeposited || 0);
    if (total >= 3000000) return 1.5;
    if (total >= 2000000) return 1.2;
    if (total >= 1500000) return 1;
    if (total >= 1000000) return 0.5;
    if (total >= 500000) return 0.2;
    return 0;
  }

  function getUserRankInfo(username) {
    const total = getUserTotalDeposited(username);
    const ranks = window.VIP_RANKS;
    let current = ranks[0];
    let next = ranks[1] || null;
    for (let i = 0; i < ranks.length; i++) {
      if (total >= ranks[i].minDeposit) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }
    const discountPct = getVipDiscountPercent(total);
    return { total, current, next, discountPct };
  }

  function applyVipDiscount(rawTotal) {
    if (!state.currentUser) return { finalTotal: rawTotal, discountPct: 0 };
    const { discountPct } = getUserRankInfo(state.currentUser.username);
    const finalTotal = Math.max(0, Math.round(rawTotal * (100 - discountPct) / 100));
    return { finalTotal, discountPct };
  }

  const state = {
    db: loadDb(),
    currentUser: null,
    activeView: 'home',
    searchQuery: '',
    activeCategory: 'all',
    sortBy: 'default',
    activeBuffTab: 'buff-tiktok',
    selectedProduct: null,
    selectedVariantId: null,
    selectedBuffItem: null,
    selectedBuffPlatform: '',
    depositAmount: 50000,
    activePendingTx: null,
    pollTimer: null,
    waitSeconds: 0,
    waitInterval: null,
    priceOverrides: {},
    stockOverrides: {},
    remoteGiftcodes: {}
  };

  function getEffectivePrice(variantId, defaultPrice) {
    return state.priceOverrides[variantId] !== undefined
      ? Number(state.priceOverrides[variantId])
      : Number(defaultPrice);
  }

  function isItemOutOfStock(item) {
    if (!item) return false;
    if (state.stockOverrides && state.stockOverrides[item.id] !== undefined) {
      return Boolean(state.stockOverrides[item.id]);
    }
    return Boolean(item.outOfStock);
  }

  function syncCurrentUser() {
    const uname = getSessionUsername();
    if (uname && state.db.users[uname]) {
      state.currentUser = state.db.users[uname];
    } else {
      state.currentUser = null;
    }
  }

  async function syncServerState() {
    try {
      const uname = getSessionUsername();
      const url = `${window.STORE_CONFIG.apiEndpoint}?action=state${uname ? `&username=${encodeURIComponent(uname)}` : ''}`;
      const res = await fetch(url);
      if (!res.ok) return;
      const data = await res.json();
      if (!data.ok) return;

      if (data.priceOverrides) {
        state.priceOverrides = data.priceOverrides;
      }
      if (data.stockOverrides) {
        state.stockOverrides = data.stockOverrides;
      }
      if (data.giftcodes) {
        state.remoteGiftcodes = data.giftcodes;
      }

      if (uname && data.user) {
        state.currentUser = data.user;
        state.db.users[uname] = data.user;

        if (Array.isArray(data.deposits)) {
          const otherDeps = state.db.deposits.filter((d) => d.username !== uname);
          state.db.deposits = [...data.deposits, ...otherDeps];
        }
        if (Array.isArray(data.orders)) {
          const otherOrds = state.db.orders.filter((o) => o.username !== uname);
          state.db.orders = [...data.orders, ...otherOrds];
        }
        saveDb(state.db);
      }

      renderHeader();
      renderFeaturedStrip();
      renderProducts();
      renderBuffSection();
      if (state.activeView === 'profile') renderProfile();
    } catch {
      // Ignore offline error
    }
  }

  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === viewName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'profile') {
      syncServerState();
      renderProfile();
    }
    if (viewName === 'deposit') renderDepositView();
  }

  function renderHeader() {
    const authBtn = document.getElementById('headerAuthBtn');
    const balancePill = document.getElementById('headerBalancePill');
    const balanceVal = document.getElementById('headerBalanceVal');
    const rankPill = document.getElementById('headerRankPill');

    if (state.currentUser) {
      const rankInfo = getUserRankInfo(state.currentUser.username);
      balancePill.style.display = 'flex';
      balanceVal.textContent = formatVnd(state.currentUser.balance);
      rankPill.style.display = 'inline-flex';
      rankPill.textContent = rankInfo.discountPct > 0
        ? `${rankInfo.current.name} (-${rankInfo.discountPct}%)`
        : rankInfo.current.name;
      const shortName = (state.currentUser.fullName || state.currentUser.username).split(' ').slice(-2).join(' ');
      const miniAvatar = state.currentUser.avatarUrl
  ? `<img src="${escapeHtml(state.currentUser.avatarUrl)}" alt="" class="header-mini-avatar">`
  : `<span class="header-mini-initial">${escapeHtml(shortName.charAt(0).toUpperCase())}</span>`;
      authBtn.innerHTML = `${miniAvatar}<span>${escapeHtml(shortName)}</span>`;
      authBtn.className = 'btn btn-secondary btn-sm';
      authBtn.onclick = () => switchView('profile');
    } else {
      balancePill.style.display = 'none';
      rankPill.style.display = 'none';
      authBtn.textContent = 'Đăng nhập';
      authBtn.className = 'btn btn-primary btn-sm';
      authBtn.onclick = () => openAuthModal('login');
    }
  }

  function renderFeaturedStrip() {
    const strip = document.getElementById('featuredStrip');
    if (!strip) return;
    const featured = window.PRODUCTS.filter((p) => p.featured).slice(0, 4);
    strip.innerHTML = featured
      .map((p) => {
        const minP = Math.min(...p.variants.map((v) => getEffectivePrice(v.id, v.price)));
        return `
        <div class="featured-chip" data-buy="${escapeHtml(p.id)}">
          <div class="featured-chip-top">
            <strong>${escapeHtml(p.name)}</strong>
            <span class="card-badge">${escapeHtml(p.badge)}</span>
          </div>
          <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(p.category)}</div>
          <div class="price-from">Từ ${formatVnd(minP)}</div>
        </div>`;
      })
      .join('');

    strip.querySelectorAll('[data-buy]').forEach((el) => {
      el.addEventListener('click', () => openProductModal(el.dataset.buy));
    });
  }

  function renderCategoryPills() {
    const container = document.getElementById('categoryPills');
    if (!container) return;
    const items = [
      { id: 'all', name: 'Tất cả' },
      ...window.PRODUCTS.map((p) => ({ id: p.id, name: p.name })),
      { id: 'buff-mxh', name: 'Buff MXH' }
    ];

    container.innerHTML = items
      .map((item) => {
        const activeClass = state.activeCategory === item.id ? 'active' : '';
        return `<button type="button" class="pill-btn ${activeClass}" data-cat="${escapeHtml(item.id)}">${escapeHtml(item.name)}</button>`;
      })
      .join('');

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.cat === 'buff-mxh') {
          document.getElementById('buffSection').scrollIntoView({ behavior: 'smooth' });
          return;
        }
        state.activeCategory = btn.dataset.cat;
        renderCategoryPills();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const emptyEl = document.getElementById('productsEmpty');
    if (!grid) return;

    const q = state.searchQuery.trim().toLowerCase();
    let list = window.PRODUCTS.filter((product) => {
      if (state.activeCategory !== 'all' && product.id !== state.activeCategory) return false;
      if (!q) return true;
      const inProd =
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDesc.toLowerCase().includes(q);
      const inVar = product.variants.some((v) => v.name.toLowerCase().includes(q));
      return inProd || inVar;
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort(
        (a, b) =>
          Math.min(...a.variants.map((v) => getEffectivePrice(v.id, v.price))) -
          Math.min(...b.variants.map((v) => getEffectivePrice(v.id, v.price)))
      );
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort(
        (a, b) =>
          Math.max(...b.variants.map((v) => getEffectivePrice(v.id, v.price))) -
          Math.max(...a.variants.map((v) => getEffectivePrice(v.id, v.price)))
      );
    }

    if (list.length === 0) {
      grid.innerHTML = '';
      emptyEl.style.display = 'block';
      return;
    }

    emptyEl.style.display = 'none';
    grid.innerHTML = list
      .map((product) => {
       const activePrices = product.variants
          .filter((v) => !isItemOutOfStock(v) && !v.contactOnly)
          .map((v) => getEffectivePrice(v.id, v.price));
        const prices = activePrices.length ? activePrices : [0];
        const minP = Math.min(...prices);
        const maxP = Math.max(...prices);
        const rangeText = minP === maxP ? formatVnd(minP) : `${formatVnd(minP)} - ${formatVnd(maxP)}`;

        const variantRows = product.variants
          .map((v) => {
            const price = getEffectivePrice(v.id, v.price);
            let priceLabel = formatVnd(price);
            let rowExtraClass = '';
            if (isItemOutOfStock(v)) {
              priceLabel = 'HẾT HÀNG';
              rowExtraClass = 'variant-out-of-stock';
            } else if (v.contactOnly) {
              priceLabel = 'IB Zalo Admin';
              rowExtraClass = 'variant-contact-only';
            }
            return `
            <div class="variant-row ${rowExtraClass}" data-buy="${escapeHtml(product.id)}" data-variant="${escapeHtml(v.id)}">
              <div class="variant-row-name">
                ${escapeHtml(v.name)}
                ${v.tag ? `<span class="mini-tag ${isItemOutOfStock(v) ? 'tag-danger' : ''}">${escapeHtml(v.tag)}</span>` : ''}
              </div>
              <div class="variant-row-price">${priceLabel}</div>
            </div>`;
          })
          .join('');

        return `
        <article class="product-card">
        ${getProductCoverHtml(product)}
          <div class="card-top">
            <div>
              <div class="card-cat">${escapeHtml(product.category)}</div>
              <h3 class="card-title">${escapeHtml(product.name)}</h3>
            </div>
            <span class="card-badge">${escapeHtml(product.badge)}</span>
          </div>
          <p class="card-desc">${escapeHtml(product.shortDesc)}</p>
          <div class="variant-list">${variantRows}</div>
          <div class="card-footer">
            <div class="price-range">
              <span>Giá từ</span>
              <strong>${rangeText}</strong>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-buy="${escapeHtml(product.id)}">
              Mua ngay
            </button>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-buy]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(el.dataset.buy, el.dataset.variant || null);
      });
    });
  }

  function renderBuffSection() {
    const tabsEl = document.getElementById('buffTabs');
    const gridEl = document.getElementById('buffGrid');
    const descEl = document.getElementById('buffPlatformDesc');
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = window.BUFF_SERVICES.map((svc) => {
      const active = svc.id === state.activeBuffTab ? 'active' : '';
      return `<button type="button" class="buff-tab ${active}" data-buff-tab="${escapeHtml(svc.id)}">${escapeHtml(svc.platform)} (${escapeHtml(svc.badge)})</button>`;
    }).join('');

    tabsEl.querySelectorAll('[data-buff-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeBuffTab = btn.dataset.buffTab;
        renderBuffSection();
      });
    });

    const currentSvc = window.BUFF_SERVICES.find((s) => s.id === state.activeBuffTab) || window.BUFF_SERVICES[0];
    descEl.textContent = currentSvc.shortDesc;

    const q = state.searchQuery.trim().toLowerCase();
    const items = currentSvc.items.filter(
      (item) => !q || item.name.toLowerCase().includes(q) || currentSvc.platform.toLowerCase().includes(q)
    );

    gridEl.innerHTML = items
      .map((item) => {
        const isComing = item.status === 'coming_soon';
        const price = getEffectivePrice(item.id, item.price);
        return `
        <div class="buff-item-card ${isComing ? 'is-disabled' : ''}">
          <div>
            <div class="buff-item-name">${escapeHtml(item.name)}</div>
            ${
              isComing
                ? '<span class="coming-badge">Coming soon</span>'
                : `<div class="buff-item-price">${formatVnd(price)} / 1 ${escapeHtml(item.unit)}</div>
                   <div style="font-size:12px;color:var(--text-muted);margin-top:3px">Tối thiểu ${item.minQty} ${escapeHtml(item.unit)}</div>`
            }
          </div>
          ${
            isComing
              ? '<button type="button" class="btn btn-secondary btn-sm" disabled style="opacity:0.55;cursor:not-allowed">Sắp ra mắt</button>'
              : `<button type="button" class="btn btn-primary btn-sm" data-buff-buy="${escapeHtml(item.id)}">Đặt buff ngay</button>`
          }
        </div>`;
      })
      .join('');

    gridEl.querySelectorAll('[data-buff-buy]').forEach((btn) => {
      btn.addEventListener('click', () => openBuffModal(currentSvc.platform, btn.dataset.buffBuy));
    });
  }

  function openProductModal(productId, preselectedVariantId = null) {
    const product = window.PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.selectedProduct = product;
    state.selectedVariantId = preselectedVariantId || product.variants[0].id;

    document.getElementById('modalProductCat').textContent = product.category;
    document.getElementById('modalProductTitle').textContent = product.name;
    document.getElementById('modalProductNote').textContent = product.deliveryNote;
    document.getElementById('orderQty').value = '1';
    document.getElementById('orderZalo').value = (state.currentUser && state.currentUser.phone) || '';
    document.getElementById('orderNote').value = '';

    renderModalVariants();
    updateOrderSummary();
    document.getElementById('productModal').classList.add('open');
  }

function renderModalVariants() {
  const listEl = document.getElementById('modalVariantList');
  if (!listEl || !state.selectedProduct) return;

  listEl.innerHTML = state.selectedProduct.variants
    .map((v) => {
      const isSelected = v.id === state.selectedVariantId;
      const price = getEffectivePrice(v.id, v.price);
      let rightLabel = formatVnd(price);
      if (isItemOutOfStock(v)) rightLabel = 'HẾT HÀNG';
      else if (v.contactOnly) rightLabel = 'IB Zalo Admin';

      return `
      <div class="variant-option ${isSelected ? 'selected' : ''} ${isItemOutOfStock(v) ? 'is-oos' : ''}" data-variant="${escapeHtml(v.id)}">
        <div style="font-weight:600;font-size:13.5px">
          ${escapeHtml(v.name)}
          ${v.tag ? `<span class="mini-tag ${isItemOutOfStock(v) ? 'tag-danger' : ''}">${escapeHtml(v.tag)}</span>` : ''}
        </div>
        <div style="font-weight:800;color:${isItemOutOfStock(v) ? 'var(--danger)' : 'var(--price-color)'};white-space:nowrap">${rightLabel}</div>
      </div>`;
    })
    .join('');

  listEl.querySelectorAll('[data-variant]').forEach((el) => {
    el.addEventListener('click', () => {
      state.selectedVariantId = el.dataset.variant;
      renderModalVariants();
      updateOrderSummary();
    });
  });
}

function updateOrderSummary() {
  if (!state.selectedProduct) return;
  const variant = state.selectedProduct.variants.find((v) => v.id === state.selectedVariantId);
  const submitBtn = document.querySelector('#orderForm button[type="submit"]');
  const totalEl = document.getElementById('orderTotalDisplay');
  const balanceHint = document.getElementById('orderBalanceHint');
  const topupShortcut = document.getElementById('orderTopupShortcut');

  if (variant && isItemOutOfStock(variant)) {
    totalEl.textContent = 'HẾT HÀNG / BỊ QUÉT CĂNG';
    balanceHint.textContent = 'Gói dịch vụ này hiện đang tạm ngưng cung cấp do quét tài khoản.';
    balanceHint.style.color = 'var(--danger)';
    topupShortcut.style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Tạm hết hàng';
    }
    return;
  }

  if (variant && variant.contactOnly) {
    totalEl.textContent = 'IB Zalo Admin báo giá';
    balanceHint.textContent = `Nhắn trực tiếp Zalo ${window.STORE_CONFIG.zaloPhone} kèm mẫu Deco bạn muốn đặt.`;
    balanceHint.style.color = 'var(--primary)';
    topupShortcut.style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Sao chép SĐT Zalo Admin';
    }
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Xác nhận mua';
  }

  const price = variant ? getEffectivePrice(variant.id, variant.price) : 0;
  const qty = Math.max(1, parseInt(document.getElementById('orderQty').value, 10) || 1);
  const rawTotal = price * qty;
  const vipRes = applyVipDiscount(rawTotal);
  const voucher = getActivePercentVoucher();
  const voucherDisc = computeVoucherDiscount(vipRes.finalTotal);
  const payableTotal = Math.max(0, vipRes.finalTotal - voucherDisc);

  totalEl.textContent = formatVnd(payableTotal);

  const oldVoucherPill = document.getElementById('modalVoucherPill');
  if (oldVoucherPill) oldVoucherPill.remove();
  if (voucher && voucherDisc > 0 && totalEl && totalEl.parentNode) {
    const pill = document.createElement('div');
    pill.id = 'modalVoucherPill';
    pill.className = 'active-voucher-pill';
    pill.innerHTML =
      '<span>🎟️ Mã ' + escapeHtml(voucher.code) + ' (-' + voucher.percent + '%): -' + formatVnd(voucherDisc) + '</span>' +
      '<button type="button" id="removeVoucherBtn" style="background:none;border:none;color:inherit;font-weight:800;cursor:pointer">✕</button>';
    totalEl.parentNode.appendChild(pill);
    document.getElementById('removeVoucherBtn').addEventListener('click', () => {
      setActivePercentVoucher(null);
      updateOrderSummary();
    });
  }

  if (!state.currentUser) {
    balanceHint.textContent = 'Vui lòng đăng nhập để thanh toán bằng số dư.';
    balanceHint.style.color = 'var(--text-muted)';
    topupShortcut.style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Đăng nhập & Đặt hàng';
    }
    return;
  }

  if (state.currentUser.balance < payableTotal) {
    const missing = payableTotal - state.currentUser.balance;
    balanceHint.textContent =
      'Số dư: ' + formatVnd(state.currentUser.balance) + ' (Còn thiếu ' + formatVnd(missing) + ')';
    balanceHint.style.color = 'var(--danger)';
    topupShortcut.style.display = 'inline-flex';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Số dư không đủ';
    }
  } else {
    balanceHint.textContent =
      'Số dư khả dụng: ' + formatVnd(state.currentUser.balance) + ' (Đủ thanh toán)';
    balanceHint.style.color = 'var(--success)';
    topupShortcut.style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Xác nhận thanh toán';
    }
  }
}

  function closeProductModal() {
    document.getElementById('productModal').classList.remove('open');
  }

  async function handleConfirmOrder(e) {
    e.preventDefault();
    if (!state.currentUser) {
      closeProductModal();
      openAuthModal('login');
      showToast('Hãy đăng nhập để đặt mua sản phẩm.', 'warning');
      return;
    }

   const variant = state.selectedProduct && state.selectedProduct.variants.find((v) => v.id === state.selectedVariantId);
    if (!variant) return;
    if (isItemOutOfStock(variant)) {
    showToast('Gói này hiện đang hết hàng.', 'error');
    return;
  }
  if (variant.contactOnly) {
    copyText(window.STORE_CONFIG.zaloPhone, 'Zalo Admin');
    return;
  }

    const price = getEffectivePrice(variant.id, variant.price);
    const qty = Math.max(1, parseInt(document.getElementById('orderQty').value, 10) || 1);
    const rawTotal = price * qty;
    const { finalTotal } = applyVipDiscount(rawTotal);
    const activeVoucher = getActivePercentVoucher();
    const voucherDisc = computeVoucherDiscount(finalTotal);
    const payableTotal = Math.max(0, finalTotal - voucherDisc);
    const zalo = document.getElementById('orderZalo').value.trim();
    const note = document.getElementById('orderNote').value.trim();

    if (!/^0\d{9,10}$/.test(zalo)) {
      showToast('Vui lòng nhập số điện thoại Zalo hợp lệ (10–11 số).', 'error');
      return;
    }

    if (state.currentUser.balance < payableTotal) {
      showToast('Số dư không đủ. Vui lòng nạp thêm tiền.', 'error');
      return;
    }

    const rankInfo = getUserRankInfo(state.currentUser.username);
    const orderId = 'CS' + Date.now().toString().slice(-7);
    const createdAt = new Date().toLocaleString('vi-VN');
    const orderRecord = {
      orderId,
      username: state.currentUser.username,
      userRank: rankInfo.current.name,
      productName: state.selectedProduct.name,
      variantName: variant.name,
      qty,
      total: rawTotal,
      voucherCode: activeVoucher ? activeVoucher.code : '',
      zalo,
      note,
      status: 'Đang xử lý - Chờ Admin giao',
      createdAt
    };

    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'order', ...orderRecord })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Không thể đặt đơn hàng. Vui lòng thử lại.', 'error');
        return;
      }

      closeProductModal();
      if (voucherDisc > 0) setActivePercentVoucher(null);
      await syncServerState();
      fireConfetti();
      showToast(`Đặt hàng thành công (${orderId})! Admin sẽ liên hệ Zalo ${zalo}.`, 'success');
    } catch {
      showToast('Lỗi kết nối máy chủ khi đặt hàng.', 'error');
    }
  }

  function openBuffModal(platform, itemId) {
    const svc = window.BUFF_SERVICES.find((s) => s.platform === platform);
   const item = svc && svc.items.find((i) => i.id === itemId);
    if (!item || item.status === 'coming_soon') return;

    state.selectedBuffPlatform = platform;
    state.selectedBuffItem = item;

    const price = getEffectivePrice(item.id, item.price);
    document.getElementById('buffModalTitle').textContent = item.name;
    document.getElementById('buffModalPrice').textContent = `${formatVnd(price)} / 1 ${item.unit} (Tối thiểu ${item.minQty})`;
    const qtyInput = document.getElementById('buffQty');
    qtyInput.min = String(item.minQty);
    qtyInput.value = String(item.minQty);
    document.getElementById('buffLink').value = '';
    document.getElementById('buffZalo').value = (state.currentUser && state.currentUser.phone) || '';

    updateBuffSummary();
    document.getElementById('buffModal').classList.add('open');
  }

  function updateBuffSummary() {
    if (!state.selectedBuffItem) return;
    const price = getEffectivePrice(state.selectedBuffItem.id, state.selectedBuffItem.price);
    const qty = Math.max(1, parseInt(document.getElementById('buffQty').value, 10) || 0);
    const rawTotal = price * qty;
    const { finalTotal, discountPct } = applyVipDiscount(rawTotal);

    document.getElementById('buffTotalDisplay').textContent = discountPct > 0
      ? `${formatVnd(finalTotal)} (Đã giảm ${discountPct}% VIP)`
      : formatVnd(finalTotal);
  }

  function closeBuffModal() {
    document.getElementById('buffModal').classList.remove('open');
  }

  async function handleConfirmBuff(e) {
    e.preventDefault();
    if (!state.currentUser) {
      closeBuffModal();
      openAuthModal('login');
      showToast('Vui lòng đăng nhập để đặt đơn Buff MXH.', 'warning');
      return;
    }

    const item = state.selectedBuffItem;
    if (!item) return;

    const price = getEffectivePrice(item.id, item.price);
    const qty = parseInt(document.getElementById('buffQty').value, 10) || 0;
    const targetLink = document.getElementById('buffLink').value.trim();
    const zalo = document.getElementById('buffZalo').value.trim();

    if (qty < item.minQty) {
      showToast(`Số lượng tối thiểu cho gói này là ${item.minQty}.`, 'error');
      return;
    }
    if (!targetLink || targetLink.length < 6) {
      showToast('Vui lòng nhập link bài viết hoặc link tài khoản cần buff.', 'error');
      return;
    }
    if (!/^0\d{9,10}$/.test(zalo)) {
      showToast('Vui lòng nhập số điện thoại Zalo hợp lệ.', 'error');
      return;
    }

    const rawTotal = price * qty;
    const { finalTotal } = applyVipDiscount(rawTotal);
    if (state.currentUser.balance < finalTotal) {
      showToast(`Số dư không đủ (cần ${formatVnd(finalTotal)}). Vui lòng nạp thêm tiền.`, 'error');
      return;
    }

    const rankInfo = getUserRankInfo(state.currentUser.username);
    const orderId = 'BF' + Date.now().toString().slice(-7);
    const createdAt = new Date().toLocaleString('vi-VN');
    const orderRecord = {
      orderId,
      username: state.currentUser.username,
      userRank: rankInfo.current.name,
      productName: `Buff ${state.selectedBuffPlatform}`,
      variantName: item.name,
      qty,
      total: rawTotal,
      zalo,
      targetLink,
      status: 'Đang chạy Buff',
      createdAt
    };

    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'order', ...orderRecord })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Không thể lên đơn Buff.', 'error');
        return;
      }

      closeBuffModal();
      await syncServerState();
      fireConfetti();
      showToast(`Đã lên đơn Buff (${orderId}) thành công!`, 'success');
    } catch {
      showToast('Lỗi kết nối máy chủ khi lên đơn Buff.', 'error');
    }
  }

  // Auth System
  function openAuthModal(tab = 'login') {
    switchAuthTab(tab);
    document.getElementById('authModal').classList.add('open');
  }

  function closeAuthModal() {
    document.getElementById('authModal').classList.remove('open');
  }

  function switchAuthTab(tab) {
    document.getElementById('authTabLogin').classList.toggle('active', tab === 'login');
    document.getElementById('authTabRegister').classList.toggle('active', tab === 'register');
    document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
  }

  async function handleRegister(e) {
    e.preventDefault();
    const fullName = document.getElementById('regFullName').value.trim();
    const usernameRaw = document.getElementById('regUsername').value.trim().toLowerCase();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (fullName.length < 2) {
      showToast('Họ và tên tối thiểu 2 ký tự.', 'error');
      return;
    }
    if (!/^[a-z0-9_]{4,20}$/.test(usernameRaw)) {
      showToast('Tên đăng nhập gồm 4–20 ký tự chữ thường, số hoặc gạch dưới.', 'error');
      return;
    }
    if (!/^0\d{9,10}$/.test(phone)) {
      showToast('Số điện thoại Zalo không hợp lệ.', 'error');
      return;
    }
    if (password.length < 6) {
      showToast('Mật khẩu tối thiểu 6 ký tự.', 'error');
      return;
    }
    if (password !== confirm) {
      showToast('Mật khẩu xác nhận không khớp.', 'error');
      return;
    }

    const passwordHash = await hashPassword(password);
    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'register',
          username: usernameRaw,
          fullName,
          phone,
          passwordHash
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Đăng ký thất bại.', 'error');
        return;
      }

      state.db.users[usernameRaw] = data.user;
      saveDb(state.db);
      setSessionUsername(usernameRaw, true);
      syncCurrentUser();
      renderHeader();
      closeAuthModal();
      fireConfetti();
      showToast(`Đăng ký thành công! Chào mừng ${fullName} đến với Cún Store.`, 'success');
    } catch {
      showToast('Lỗi kết nối máy chủ khi đăng ký.', 'error');
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const remember = document.getElementById('loginRemember').checked;

    const passwordHash = await hashPassword(password);
    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'login',
          identifier,
          passwordHash
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Đăng nhập thất bại.', 'error');
        return;
      }

      state.db.users[data.user.username] = data.user;
      saveDb(state.db);
      setSessionUsername(data.user.username, remember);
      syncCurrentUser();
      renderHeader();
      closeAuthModal();
      await syncServerState();
      showToast(`Xin chào ${data.user.fullName}!`, 'success');
      if (state.activeView === 'profile') renderProfile();
      if (state.activeView === 'deposit') renderDepositView();
    } catch {
      showToast('Lỗi kết nối máy chủ khi đăng nhập.', 'error');
    }
  }

  function handleLogout() {
    clearSession();
    state.currentUser = null;
    renderHeader();
    showToast('Đã đăng xuất tài khoản.', 'info');
    switchView('home');
  }

  // Deposit Flow
  function generateTransferNote() {
    const uname = state.currentUser ? state.currentUser.username.toUpperCase() : 'KHACH';
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `CUNSTORE ${uname} ${rand}`;
  }

  function updateQrPreview() {
    const amount = Math.max(10000, parseInt(document.getElementById('depositAmountInput').value, 10) || 10000);
    state.depositAmount = amount;
    const noteEl = document.getElementById('depositTransferNote');
    const note = noteEl.dataset.note || generateTransferNote();
    noteEl.dataset.note = note;
    noteEl.textContent = note;

    const qrImg = document.getElementById('depositQrImage');
    const dynamicQrUrl = `https://img.vietqr.io/image/MB-${window.STORE_CONFIG.bank.accountNumber}-compact2.png?amount=${amount}&addInfo=${encodeURIComponent(note)}&accountName=${encodeURIComponent(window.STORE_CONFIG.bank.accountName)}`;
    qrImg.onerror = () => {
      qrImg.onerror = null;
      qrImg.src = window.STORE_CONFIG.bank.qrFallback;
    };
    qrImg.src = dynamicQrUrl;
  }

  function renderDepositView() {
    const authGuard = document.getElementById('depositAuthGuard');
    const mainWrap = document.getElementById('depositMainWrap');

    if (!state.currentUser) {
      authGuard.style.display = 'block';
      mainWrap.style.display = 'none';
      return;
    }

    authGuard.style.display = 'none';
    mainWrap.style.display = 'grid';
    document.getElementById('depositAmountInput').value = state.depositAmount;
    updateQrPreview();
    renderWaitingBox();
  }

  function renderWaitingBox() {
    const formBox = document.getElementById('depositFormBox');
    const waitBox = document.getElementById('depositWaitingBox');

    if (!state.activePendingTx) {
      formBox.style.display = 'block';
      waitBox.style.display = 'none';
      return;
    }

    formBox.style.display = 'none';
    waitBox.style.display = 'block';
    document.getElementById('waitTxId').textContent = state.activePendingTx.txId;
    document.getElementById('waitTxAmount').textContent = formatVnd(state.activePendingTx.amount);
    document.getElementById('waitTxNote').textContent = state.activePendingTx.note;
  }

  function stopPolling() {
    if (state.pollTimer) clearInterval(state.pollTimer);
    if (state.waitInterval) clearInterval(state.waitInterval);
    state.pollTimer = null;
    state.waitInterval = null;
  }

  async function approveDeposit() {
    const amount = (state.activePendingTx && state.activePendingTx.amount) || 0;
    stopPolling();
    state.activePendingTx = null;
    renderWaitingBox();
    await syncServerState();
    fireConfetti();
    showToast(`Admin đã duyệt! +${formatVnd(amount)} đã cộng vào tài khoản.`, 'success');
  }

  async function rejectDeposit() {
    stopPolling();
    state.activePendingTx = null;
    renderWaitingBox();
    await syncServerState();
    showToast('Yêu cầu nạp tiền đã bị Admin từ chối.', 'error');
  }

  async function handleCreateDeposit(e) {
    e.preventDefault();
    if (!state.currentUser) {
      openAuthModal('login');
      return;
    }

    const amount = parseInt(document.getElementById('depositAmountInput').value, 10) || 0;
    if (amount < 10000) {
      showToast('Số tiền nạp tối thiểu là 10.000đ.', 'error');
      return;
    }

    const note = document.getElementById('depositTransferNote').textContent.trim();
    const txId = 'NT' + Date.now().toString().slice(-7);
    const createdAt = new Date().toLocaleString('vi-VN');

    const depositRecord = {
      txId,
      username: state.currentUser.username,
      fullName: state.currentUser.fullName,
      amount,
      note,
      status: 'Chờ duyệt',
      createdAt
    };

    state.db.deposits.unshift(depositRecord);
    saveDb(state.db);

    state.activePendingTx = depositRecord;
    state.waitSeconds = 0;
    renderWaitingBox();

    stopPolling();
    state.waitInterval = setInterval(() => {
      state.waitSeconds += 1;
      const mins = String(Math.floor(state.waitSeconds / 60)).padStart(2, '0');
      const secs = String(state.waitSeconds % 60).padStart(2, '0');
      const timerEl = document.getElementById('waitTimer');
      if (timerEl) timerEl.textContent = `${mins}:${secs}`;
    }, 1000);

    const serverBadge = document.getElementById('waitServerStatus');
    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'deposit', ...depositRecord })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        serverBadge.textContent = 'Đã gửi yêu cầu về Bot Telegram của Admin. Vui lòng chờ Admin bấm duyệt!';
        state.pollTimer = setInterval(async () => {
          try {
            const check = await fetch(`${window.STORE_CONFIG.apiEndpoint}?txId=${encodeURIComponent(txId)}`);
            const statusData = await check.json();
            if (statusData.status === 'approved') approveDeposit();
            if (statusData.status === 'rejected') rejectDeposit();
          } catch {
            // Keep polling
          }
        }, 3500);
      } else {
        serverBadge.textContent = data.error || 'Chưa kết nối được API Bot Telegram.';
      }
    } catch {
      serverBadge.textContent = 'Chưa kết nối được API Bot Telegram.';
    }

    showToast('Đã tạo yêu cầu nạp tiền. Đang chờ Admin duyệt qua Telegram.', 'info');
  }
function compressImageToDataUrl(file, maxSize = 240, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let w = img.width;
          let h = img.height;
          if (w > h) {
            if (w > maxSize) { h = Math.round((h * maxSize) / w); w = maxSize; }
          } else {
            if (h > maxSize) { w = Math.round((w * maxSize) / h); h = maxSize; }
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleAvatarUpload(file) {
    if (!file || !state.currentUser) return;
    if (!file.type.startsWith('image/')) {
      showToast('Vui lòng chọn tệp hình ảnh (JPG, PNG, WEBP).', 'error');
      return;
    }

    try {
      showToast('Đang xử lý và lưu ảnh đại diện...', 'info');
      const dataUrl = await compressImageToDataUrl(file, 256, 0.82);

      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'update_avatar',
          username: state.currentUser.username,
          avatarUrl: dataUrl
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Không thể lưu ảnh đại diện.', 'error');
        return;
      }

      state.currentUser = data.user;
      state.db.users[data.user.username] = data.user;
      saveDb(state.db);
      renderHeader();
      renderProfile();
      showToast('Đã cập nhật ảnh đại diện mới!', 'success');
    } catch {
      showToast('Lỗi xử lý ảnh đại diện.', 'error');
    }
  }

  function applyAvatarToElement(el, user, editable = false) {
    if (!el || !user) return;
    const initial = (user.fullName || user.username || 'U').charAt(0).toUpperCase();
    if (user.avatarUrl) {
      el.innerHTML = `<img src="${escapeHtml(user.avatarUrl)}" alt="Avatar" class="user-avatar-img">${editable ? '<span class="avatar-edit-badge">Đổi ảnh</span>' : ''}`;
    } else {
      el.innerHTML = `<span>${escapeHtml(initial)}</span>${editable ? '<span class="avatar-edit-badge">Đổi ảnh</span>' : ''}`;
    }
  }
  // Profile ("Tôi")
  function renderProfile() {
    const authGuard = document.getElementById('profileAuthGuard');
    const content = document.getElementById('profileContent');

    if (!state.currentUser) {
      authGuard.style.display = 'block';
      content.style.display = 'none';
      return;
    }

    authGuard.style.display = 'none';
    content.style.display = 'block';

    const u = state.currentUser;
    const rankInfo = getUserRankInfo(u.username);
    const userDeposits = state.db.deposits.filter((d) => d.username === u.username);
    const userOrders = state.db.orders.filter((o) => o.username === u.username);

    const profAvatarEl = document.getElementById('profAvatar');
    profAvatarEl.classList.add('avatar-editable');
    profAvatarEl.title = 'Bấm để thay đổi ảnh đại diện';
    applyAvatarToElement(profAvatarEl, u, true);
    document.getElementById('profName').textContent = u.fullName;
    document.getElementById('profRankBadge').textContent = rankInfo.discountPct > 0
      ? `${rankInfo.current.name} (Giảm ${rankInfo.discountPct}%)`
      : rankInfo.current.name;
    document.getElementById('profMeta').textContent = `@${u.username} • Zalo: ${u.phone}`;
    document.getElementById('profBalance').textContent = formatVnd(u.balance);
    document.getElementById('profTotalDeposited').textContent = formatVnd(rankInfo.total);
    document.getElementById('profOrderCount').textContent = String(userOrders.length);

    document.getElementById('vipPerkText').textContent = rankInfo.discountPct > 0
      ? `${rankInfo.current.perk} • Tự động giảm ${rankInfo.discountPct}% mọi đơn hàng.`
      : rankInfo.current.perk;
    const giftBtn = document.getElementById('vipGiftClaimBtn');
    giftBtn.style.display = rankInfo.total >= 500000 ? 'inline-flex' : 'none';

    const barFill = document.getElementById('vipBarFill');
    const nextLabel = document.getElementById('vipNextLabel');
    if (rankInfo.next) {
      const pct = Math.min(100, Math.round((rankInfo.total / rankInfo.next.minDeposit) * 100));
      barFill.style.width = `${pct}%`;
      const needMore = rankInfo.next.minDeposit - rankInfo.total;
      nextLabel.textContent = `Cần nạp thêm ${formatVnd(needMore)} để đạt ${rankInfo.next.name} (${formatVnd(rankInfo.next.minDeposit)})`;
    } else {
      barFill.style.width = '100%';
      nextLabel.textContent = 'Bạn đã đạt cấp bậc VIP cao nhất (VIP 5 - Giảm 10%)!';
    }

    const depBody = document.getElementById('depositHistoryBody');
    if (userDeposits.length === 0) {
      depBody.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted);text-align:center">Chưa có biến động số dư nào.</td></tr>';
    } else {
      depBody.innerHTML = userDeposits
        .map((d) => {
          const cls =
            d.status === 'Thành công'
              ? 'status-success'
              : d.status === 'Từ chối'
              ? 'status-rejected'
              : 'status-pending';
          const amountStr = d.amount >= 0 ? `+${formatVnd(d.amount)}` : formatVnd(d.amount);
          return `
          <tr>
            <td><code>${escapeHtml(d.txId)}</code></td>
            <td style="font-weight:700;color:${d.amount >= 0 ? 'var(--success)' : 'var(--danger)'}">${amountStr}</td>
            <td><code>${escapeHtml(d.note)}</code></td>
            <td>${escapeHtml(d.createdAt)}</td>
            <td><span class="status-badge ${cls}">${escapeHtml(d.status)}</span></td>
          </tr>`;
        })
        .join('');
    }

    const ordBody = document.getElementById('orderHistoryBody');
    if (userOrders.length === 0) {
      ordBody.innerHTML = '<tr><td colspan="6" style="color:var(--text-muted);text-align:center">Bạn chưa có đơn hàng nào.</td></tr>';
    } else {
ordBody.innerHTML = userOrders
      .map((o) => {
        const ordCls = String(o.status).includes('Hoàn thành')
          ? 'status-success'
          : String(o.status).includes('Đã hủy')
          ? 'status-rejected'
          : 'status-pending';

        let orderForRenew = o;
        const rawTime = String(o.createdAt || '');
        const vnDateMatch = rawTime.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (vnDateMatch && isNaN(new Date(rawTime).getTime())) {
          const isoStr =
            vnDateMatch[3] +
            '-' +
            vnDateMatch[2].padStart(2, '0') +
            '-' +
            vnDateMatch[1].padStart(2, '0');
          orderForRenew = Object.assign({}, o, { createdAt: isoStr });
        }

        const renewInfo = getOrderRenewalInfo(orderForRenew);
        const renewHtml = renewInfo
          ? `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:5px;margin-top:6px">
               <span class="renewal-badge ${renewInfo.stateClass}">${escapeHtml(renewInfo.badgeText)}</span>
               <button type="button" class="btn-renew-quick" data-renew-prod="${escapeHtml(renewInfo.productId)}" data-renew-var="${escapeHtml(renewInfo.variantId)}" data-renew-name="${escapeHtml(renewInfo.displayName)}">↻ ${escapeHtml(renewInfo.btnText)}</button>
             </div>`
          : '';

        return `
        <tr>
          <td><code>${escapeHtml(o.orderId)}</code></td>
          <td><strong>${escapeHtml(o.productName)}</strong><br><span style="font-size:12px;color:var(--text-muted)">${escapeHtml(o.variantName || '')}</span></td>
          <td>${escapeHtml(o.zalo)}</td>
          <td style="font-weight:700;color:var(--price-color)">${formatVnd(o.total)}</td>
          <td>${escapeHtml(o.createdAt)}</td>
          <td>
            <span class="status-badge ${ordCls}">${escapeHtml(o.status)}</span>
            ${renewHtml}
          </td>
        </tr>`;
      })
      .join('');

    ordBody.querySelectorAll('.btn-renew-quick').forEach((btn) => {
      btn.addEventListener('click', () => {
        triggerQuickRenew(
          btn.getAttribute('data-renew-prod'),
          btn.getAttribute('data-renew-var'),
          btn.getAttribute('data-renew-name')
        );
      });
    });
  }
  }

  async function handleRedeemGiftcode(e) {
    e.preventDefault();
    if (!state.currentUser) return;
    const input = document.getElementById('giftcodeInput');
    const code = input.value.trim().toUpperCase();

    if (!code) {
      showToast('Vui lòng nhập mã Giftcode.', 'warning');
      return;
    }

    try {
      const res = await fetch(window.STORE_CONFIG.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'redeem_giftcode',
          username: state.currentUser.username,
          code
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        showToast(data.error || 'Áp dụng Giftcode thất bại.', 'error');
        return;
      }

     input.value = '';
    if (data.type === 'percent' || data.percent) {
      setActivePercentVoucher({
        code: code,
        type: 'percent',
        percent: Number(data.percent),
        maxDiscount: Number(data.maxDiscount) || 50000
      });
      fireConfetti();
      showToast(
        'Đã kích hoạt mã ' + code + ' giảm ' + data.percent + '% (tối đa ' +
        formatVnd(Number(data.maxDiscount) || 50000) + ') cho đơn tiếp theo!',
        'success'
      );
      return;
    }
    await syncServerState();
    renderProfile();
    fireConfetti();
    showToast(`Áp dụng Giftcode thành công! +${formatVnd(data.amount)}`, 'success');
    } catch {
      showToast('Lỗi kết nối máy chủ khi nhập Giftcode.', 'error');
    }
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(state.db, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cun-store-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống bản sao lưu dữ liệu.', 'success');
  }

  function importBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = safeParse(reader.result, null);
      if (!parsed || !parsed.users || !Array.isArray(parsed.deposits) || !Array.isArray(parsed.orders)) {
        showToast('File sao lưu không hợp lệ.', 'error');
        return;
      }
      state.db = parsed;
      saveDb(state.db);
      syncCurrentUser();
      renderHeader();
      renderProfile();
      showToast('Khôi phục dữ liệu thành công!', 'success');
    };
    reader.readAsText(file);
  }

  // === LIVE SOCIAL PROOF ===
function initLiveSocialProof() {
  if (document.getElementById('socialProofToast')) return;

  const toast = document.createElement('div');
  toast.id = 'socialProofToast';
  toast.className = 'social-proof-toast';
  toast.innerHTML =
    '<div class="sp-badge-icon" id="spAvatar">CS</div>' +
    '<div class="sp-content">' +
      '<div class="sp-title" id="spUser">Khách hàng</div>' +
      '<div class="sp-desc" id="spAction">vừa nâng cấp dịch vụ</div>' +
      '<div class="sp-time" id="spTime">Vừa xong</div>' +
    '</div>' +
    '<button type="button" class="sp-close" id="spCloseBtn" aria-label="Đóng">&times;</button>';
  document.body.appendChild(toast);

  let dismissed = false;
  let hideTimer = null;

  document.getElementById('spCloseBtn').addEventListener('click', () => {
    dismissed = true;
    toast.classList.remove('show');
  });

  function maskName(raw) {
    const clean = String(raw || 'Khách').trim();
    const parts = clean.split(/\s+/);
    const lastWord = parts[parts.length - 1] || 'K';
    return 'Bạn ' + lastWord.charAt(0).toUpperCase() + '***';
  }

  function buildFeedPool() {
    const pool = [];
    const orders = (state.db && Array.isArray(state.db.orders)) ? state.db.orders : [];
    const deposits = (state.db && Array.isArray(state.db.deposits)) ? state.db.deposits : [];

    orders.slice(0, 12).forEach((o) => {
      const itemName = o.variantName || o.variant_name || o.productName || o.product_name || 'gói dịch vụ';
      pool.push({
        user: maskName(o.fullName || o.username),
        initial: (o.username || 'K').charAt(0).toUpperCase(),
        action: 'vừa đặt ' + itemName,
        time: 'Gần đây'
      });
    });

    deposits.filter((d) => d.status === 'approved').slice(0, 8).forEach((d) => {
      pool.push({
        user: maskName(d.fullName || d.username),
        initial: (d.username || 'N').charAt(0).toUpperCase(),
        action: 'vừa nạp ' + formatVnd(Number(d.amount) || 50000) + ' vào tài khoản',
        time: 'Giao dịch thành công'
      });
    });

    const fallback = [
      { user: 'Bạn H***', initial: 'H', action: 'vừa nâng cấp YouTube Premium 1 tháng', time: '2 phút trước' },
      { user: 'Bạn T***', initial: 'T', action: 'vừa mua Discord Nitro Boost 1 tháng', time: '4 phút trước' },
      { user: 'Bạn M***', initial: 'M', action: 'vừa nạp 100.000đ qua VietQR', time: '6 phút trước' },
      { user: 'Bạn K***', initial: 'K', action: 'vừa nâng cấp Spotify Premium 6 tháng', time: '9 phút trước' },
      { user: 'Bạn L***', initial: 'L', action: 'vừa đặt 1.000 Tim TikTok', time: '12 phút trước' },
      { user: 'Bạn D***', initial: 'D', action: 'vừa nâng cấp ChatGPT Plus 1 tháng', time: '15 phút trước' }
    ];

    return pool.length >= 4 ? pool : pool.concat(fallback);
  }

  let idx = 0;
  function showNextProof() {
    if (dismissed) return;
    const pool = buildFeedPool();
    const item = pool[idx % pool.length];
    idx += 1;

    document.getElementById('spAvatar').textContent = item.initial;
    document.getElementById('spUser').textContent = item.user;
    document.getElementById('spAction').textContent = item.action;
    document.getElementById('spTime').textContent = item.time;

    toast.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 5000);
  }

  setTimeout(() => {
    showNextProof();
    setInterval(showNextProof, 20000);
  }, 4500);
}

// === NHẮC GIA HẠN GÓI 1 CHẠM ===
function parsePackageDurationDays(text) {
  const s = String(text || '').toLowerCase();
  if (!s || /buff|like|follow|view|comment|deco/.test(s)) return 0;
  if (/1\s*năm|12\s*tháng/.test(s)) return 365;
  if (/6\s*tháng/.test(s)) return 180;
  if (/3\s*tháng/.test(s)) return 90;
  if (/2\s*tháng/.test(s)) return 60;
  if (/1\s*tháng/.test(s)) return 30;
  if (/14\s*ngày|2\s*tuần/.test(s)) return 14;
  if (/7\s*ngày|1\s*tuần/.test(s)) return 7;
  return 0;
}

function getOrderRenewalInfo(order) {
  if (!order || order.status === 'cancelled' || order.status === 'rejected') return null;
  const label = (order.variantName || order.variant_name || '') + ' ' + (order.productName || order.product_name || '');
  const durationDays = parsePackageDurationDays(label);
  if (!durationDays) return null;

  const rawDate = order.createdAt || order.created_at || order.date;
  const startMs = rawDate ? new Date(rawDate).getTime() : NaN;
  if (isNaN(startMs)) return null;

  const expireMs = startMs + durationDays * 86400000;
  const daysLeft = Math.ceil((expireMs - Date.now()) / 86400000);

  let stateClass = 'ok';
  let badgeText = 'Còn ' + daysLeft + ' ngày';
  let btnText = 'Gia hạn thêm';

  if (daysLeft <= 0) {
    stateClass = 'expired';
    badgeText = 'Đã hết hạn';
    btnText = 'Gia hạn ngay';
  } else if (daysLeft <= 5) {
    stateClass = 'warn';
    badgeText = 'Sắp hết hạn (còn ' + daysLeft + ' ngày)';
    btnText = 'Gia hạn nhanh';
  }

  return {
    daysLeft: daysLeft,
    stateClass: stateClass,
    badgeText: badgeText,
    btnText: btnText,
    productId: order.productId || order.product_id || '',
    variantId: order.variantId || order.variant_id || '',
    displayName: order.variantName || order.variant_name || order.productName || order.product_name || 'Gói dịch vụ'
  };
}

function triggerQuickRenew(productId, variantId, fallbackName) {
  const catalog = window.STORE_PRODUCTS || (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []);
  let targetProd = catalog.find((p) => p.id === productId);
  let targetVarId = variantId;

  if (!targetProd && fallbackName) {
    const kw = String(fallbackName).toLowerCase();
    for (let i = 0; i < catalog.length; i += 1) {
      const foundVar = catalog[i].variants.find((v) => kw.indexOf(v.name.toLowerCase()) !== -1);
      if (foundVar) {
        targetProd = catalog[i];
        targetVarId = foundVar.id;
        break;
      }
    }
  }

  if (!targetProd) {
    switchView('home');
    showToast('Vui lòng chọn gói cần gia hạn trên trang chủ.', 'warning');
    return;
  }

  openProductModal(targetProd.id, targetVarId || null);
}
// === 1. PWA WEB PUSH RA MÀN HÌNH KHÓA ===
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i += 1) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function subscribeLockScreenPush() {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    showToast('Trình duyệt này chưa hỗ trợ thông báo đẩy.', 'warning');
    return;
  }
  if (!state.currentUser) {
    openAuthModal('login');
    showToast('Vui lòng đăng nhập để nhận thông báo đơn hàng!', 'warning');
    return;
  }

  const perm = await Notification.requestPermission();
  if (perm !== 'granted') {
    showToast('Bạn đã chặn quyền thông báo trên trình duyệt.', 'error');
    return;
  }

  try {
    const reg = await navigator.serviceWorker.ready;
    const keyRes = await fetch('/api/push');
    const keyData = await keyRes.json();
    if (!keyData || !keyData.publicKey) {
      showToast('Đã bật thông báo trạng thái đơn trên thiết bị!', 'success');
      return;
    }

    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(keyData.publicKey)
    });

    await fetch('/api/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'subscribe',
        username: state.currentUser.username,
        subscription: sub
      })
    });

    const pill = document.getElementById('pushNotifyPill');
    if (pill) pill.style.display = 'none';
    showToast('Đã bật thông báo đẩy ra màn hình khóa thành công!', 'success');
  } catch (e) {
    showToast('Không thể đăng ký Push lúc này, thử lại sau nhé.', 'error');
  }
}

function initLockScreenPushUI() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'granted') return;
  if (document.getElementById('pushNotifyPill')) return;

  const btn = document.createElement('button');
  btn.id = 'pushNotifyPill';
  btn.type = 'button';
  btn.className = 'push-notify-pill';
  btn.innerHTML = '🔔 Bật thông báo đơn';
  btn.addEventListener('click', subscribeLockScreenPush);
  document.body.appendChild(btn);
}


// === 2. TRỢ LÝ CÚN AI CSKH & CHỐT ĐƠN ===
function buildCatalogContextForAI() {
  const lines = ['[GÓI NÂNG CẤP TÀI KHOẢN]'];
  const prods = window.PRODUCTS || [];
  prods.forEach((p) => {
    const vars = (p.variants || [])
      .map((v) => {
        if (isItemOutOfStock(v)) return v.name + ': Hết hàng';
        if (v.contactOnly) return v.name + ': Liên hệ Zalo Admin';
        return v.name + ': ' + formatVnd(getEffectivePrice(v.id, v.price));
      })
      .join(' | ');
    lines.push('- ID: ' + p.id + ' | Tên: ' + p.name + ' (' + p.category + ') | Gói: ' + vars);
  });

  lines.push('\n[DỊCH VỤ BUFF TƯƠNG TÁC MXH]');
  const buffs = window.BUFF_SERVICES || [];
  buffs.forEach((svc) => {
    const plat = svc.platform || '';
    const platName = svc.name || plat;
    const itemTexts = (svc.items || []).map((it) => {
      if (it.status === 'coming_soon') {
        return it.name + ' (Sắp ra mắt)';
      }
      const unitPrice = getEffectivePrice(it.id, it.price);
      return it.name + ' [Mã: ' + plat + ':' + it.id + ']: ' + formatVnd(unitPrice) + '/lượt';
    });
    lines.push('- Nền tảng ' + platName + ' (platform: ' + plat + '): ' + itemTexts.join(' | '));
  });

  return lines.join('\n');
}

function buildUserContextForAI() {
  const activeV = getActivePercentVoucher();
  const voucherNote = activeV
    ? ' | Đang kích hoạt mã giảm ' + activeV.code + ' (-' + activeV.percent + '%, tối đa ' + formatVnd(activeV.maxDiscount || 50000) + ')'
    : '';

  if (!state.currentUser) {
    return 'Khách chưa đăng nhập.' + voucherNote;
  }

  const u = state.currentUser;
  const rank = getUserRankInfo(u.username);
  const myOrders = (state.db && state.db.orders ? state.db.orders : [])
    .filter((o) => o.username === u.username)
    .slice(0, 3)
    .map((o) => '#' + o.orderId + ' (' + o.productName + ' - ' + o.status + ')')
    .join('; ');

  return (
    'Khách: ' + u.fullName + ' (@' + u.username + '), Số dư: ' + formatVnd(u.balance) +
    ', Hạng: ' + rank.current.name + ' (Chiết khấu ' + rank.discountPct + '%).' +
    voucherNote +
    ' Đơn gần nhất: ' + (myOrders || 'Chưa có đơn nào.')
  );
}

function initCunAIWidget() {
  if (document.getElementById('cunPuppyActor')) return;

  const aiHistory = [];
  const puppyLines = [
    'Gâu gâu! Cần tìm gói rẻ nhắn mình nha.',
    'YouTube Premium chỉ từ 35k nè! ',
    'Buff tim TikTok, FB siêu tốc! ',
    'Bấm vào mình để săn ưu đãi VIP nhé! ',
    'Đơn hàng tới đâu rồi? Hỏi mình nha! '
  ];

  // Tạo linh vật chú cún Shiba dễ thương di chuyển ở lề phải
  const puppy = document.createElement('div');
  puppy.id = 'cunPuppyActor';
  puppy.className = 'cun-puppy-actor is-idle';
  puppy.title = 'Chào bạn! Bấm vào Cún AI để được tư vấn 24/7';
  puppy.innerHTML =
    '<div class="cun-puppy-bubble" id="cunPuppyBubble">Gâu gâu! Cần tìm gói rẻ nhắn mình nha 🐾</div>' +
    '<svg class="cun-puppy-svg" viewBox="0 0 72 76" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="36" cy="70" rx="18" ry="4" fill="rgba(15,23,42,0.18)"/>' +
      '<g class="puppy-tail">' +
        '<path d="M52 52 C64 46, 66 34, 57 33 C51 32, 50 42, 52 52 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
        '<circle cx="58" cy="36" r="3.5" fill="#fef3c7"/>' +
      '</g>' +
      '<g class="puppy-body-group">' +
        '<rect x="21" y="42" width="30" height="24" rx="12" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
        '<ellipse cx="36" cy="55" rx="10" ry="9" fill="#fef3c7"/>' +
        '<path d="M23 43 Q36 48 49 43" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="36" cy="47" r="3" fill="#facc15" stroke="#92400e" stroke-width="1.2"/>' +
        '<ellipse class="puppy-paw-l" cx="27" cy="66" rx="5.5" ry="4" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>' +
        '<ellipse class="puppy-paw-r" cx="45" cy="66" rx="5.5" ry="4" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>' +
        '<path d="M18 24 L14 8 L28 17 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M19 21 L17 12 L25 18 Z" fill="#fbcfe8"/>' +
        '<path d="M54 24 L58 8 L44 17 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M53 21 L55 12 L47 18 Z" fill="#fbcfe8"/>' +
        '<ellipse cx="36" cy="30" rx="20" ry="17" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' +
        '<path d="M17 31 C18 42, 28 46, 36 46 C44 46, 54 42, 55 31 C48 31, 42 34, 36 30 C30 34, 24 31, 17 31 Z" fill="#fef3c7"/>' +
        '<circle cx="23" cy="35" r="3" fill="#fda4af" opacity="0.75"/>' +
        '<circle cx="49" cy="35" r="3" fill="#fda4af" opacity="0.75"/>' +
        '<g class="puppy-eyes">' +
          '<circle cx="28" cy="29" r="3.2" fill="#1e293b"/>' +
          '<circle cx="29" cy="28" r="1.1" fill="#ffffff"/>' +
          '<circle cx="44" cy="29" r="3.2" fill="#1e293b"/>' +
          '<circle cx="45" cy="28" r="1.1" fill="#ffffff"/>' +
        '</g>' +
        '<ellipse cx="36" cy="35" rx="3.4" ry="2.4" fill="#1e293b"/>' +
        '<path d="M32 39 Q36 42 36 38 Q36 42 40 39" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M34.5 40.5 Q36 44.5 37.5 40.5 Z" fill="#fb7185"/>' +
      '</g>' +
    '</svg>';

  const box = document.createElement('div');
  box.id = 'cunAiBox';
  box.className = 'cun-ai-box';
const miniShibaSvg =
    '<svg width="26" height="26" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M16 26 L12 8 L28 18 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M56 26 L60 8 L44 18 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>' +
      '<ellipse cx="36" cy="36" rx="23" ry="20" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/>' +
      '<path d="M14 37 C16 50, 27 55, 36 55 C45 55, 56 50, 58 37 C50 37, 43 41, 36 36 C29 41, 22 37, 14 37 Z" fill="#fef3c7"/>' +
      '<circle cx="27" cy="34" r="3.5" fill="#1e293b"/>' +
      '<circle cx="45" cy="34" r="3.5" fill="#1e293b"/>' +
      '<ellipse cx="36" cy="41" rx="3.8" ry="2.8" fill="#1e293b"/>' +
      '<path d="M31 46 Q36 50 36 45 Q36 50 41 46" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>' +
    '</svg>';

  const welcomeHtml =
    '<div class="ai-msg-row bot">' +
      '<div class="ai-bot-mini-badge">🐾</div>' +
      '<div class="ai-msg bot">Gâu gâu! Mình là <b>Cún AI</b> của Cún Store. Bạn đang cần nâng cấp YouTube, Netflix, Discord Nitro hay Buff tim/follow TikTok, Facebook để mình báo giá nhanh nhé? ✨</div>' +
    '</div>';

  box.innerHTML =
    '<div class="cun-ai-head">' +
      '<div class="cun-ai-head-left">' +
        '<div class="cun-ai-head-avatar">' + miniShibaSvg + '</div>' +
        '<div>' +
          '<strong style="font-size:14px;display:block">Cún AI — Trợ lý Cún Store</strong>' +
          '<div class="cun-ai-status-row"><span class="cun-ai-online-dot"></span><span>Trực tuyến • Báo giá &amp; tra đơn 24/7</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="cun-ai-head-actions">' +
        '<button type="button" id="cunAiClear" class="cun-ai-icon-btn" title="Làm mới cuộc trò chuyện">↻</button>' +
        '<button type="button" id="cunAiClose" class="cun-ai-icon-btn" title="Thu nhỏ">&times;</button>' +
      '</div>' +
    '</div>' +
    '<div class="cun-ai-messages" id="cunAiMsgs">' + welcomeHtml + '</div>' +
    '<div class="cun-ai-chips">' +
      '<button type="button" class="cun-ai-chip" data-q="Giá YouTube Premium bao nhiêu?"> YouTube Premium</button>' +
      '<button type="button" class="cun-ai-chip" data-q="Bảng giá Buff tim và follow TikTok, Facebook"> Buff TikTok / FB</button>' +
      '<button type="button" class="cun-ai-chip" data-q="Quyền lợi các hạng VIP thế nào?"> Hạng VIP</button>' +
      '<button type="button" class="cun-ai-chip" data-q="Kiểm tra đơn hàng gần nhất của mình"> Tra cứu đơn</button>' +
    '</div>' +
    '<form class="cun-ai-form" id="cunAiForm">' +
      '<input type="text" id="cunAiInput" placeholder="Hỏi Cún AI bất cứ điều gì..." autocomplete="off" />' +
      '<button type="submit">Gửi ➤</button>' +
    '</form>';

  document.body.appendChild(puppy);
  document.body.appendChild(box);

  const bubbleEl = document.getElementById('cunPuppyBubble');
  const msgsEl = document.getElementById('cunAiMsgs');
  const inputEl = document.getElementById('cunAiInput');

  function spawnPuppyHeart() {
    const h = document.createElement('span');
    h.className = 'puppy-heart-fx';
    h.textContent = Math.random() > 0.4 ? '❤️' : '🐾';
    h.style.left = (16 + Math.floor(Math.random() * 28)) + 'px';
    puppy.appendChild(h);
    puppy.classList.add('is-happy');
    setTimeout(() => {
      if (h && h.parentNode) h.remove();
      puppy.classList.remove('is-happy');
    }, 850);
  }

  let currentY = 140;
  let targetY = 340;
  let isHovered = false;
  let isDragging = false;
  let dragMoved = false;
  let dragOffsetY = 0;
  let pauseUntil = Date.now() + 2200;
  let lineIdx = 0;

  function clampPuppyY(y) {
    const minY = 92;
    const maxY = Math.max(160, window.innerHeight - 105);
    return Math.min(maxY, Math.max(minY, y));
  }

  function syncChatBoxPosition() {
    if (window.innerWidth <= 768) {
      box.style.top = '';
      box.style.bottom = '84px';
      return;
    }
    const boxHeight = 490;
    const idealTop = Math.min(
      Math.max(84, currentY - 130),
      Math.max(84, window.innerHeight - boxHeight - 20)
    );
    box.style.bottom = 'auto';
    box.style.top = idealTop + 'px';
  }

  setTimeout(() => {
    if (!box.classList.contains('open')) bubbleEl.classList.add('show');
  }, 1500);

  setInterval(() => {
    if (box.classList.contains('open') || isDragging) {
      bubbleEl.classList.remove('show');
      return;
    }
    lineIdx = (lineIdx + 1) % puppyLines.length;
    bubbleEl.textContent = puppyLines[lineIdx];
    bubbleEl.classList.add('show');
    setTimeout(() => {
      bubbleEl.classList.remove('show');
    }, 4200);
  }, 8500);

  setInterval(() => {
    if (isDragging || isHovered || box.classList.contains('open')) {
      puppy.classList.remove('is-walking');
      puppy.classList.add('is-idle');
      return;
    }

    const now = Date.now();
    if (now < pauseUntil) {
      puppy.classList.remove('is-walking');
      puppy.classList.add('is-idle');
      return;
    }

    const diff = targetY - currentY;
    if (Math.abs(diff) <= 3) {
      currentY = targetY;
      puppy.style.top = currentY + 'px';
      puppy.classList.remove('is-walking');
      puppy.classList.add('is-idle');
      pauseUntil = now + 2600 + Math.floor(Math.random() * 2200);
      const minY = 95;
      const maxY = Math.max(180, window.innerHeight - 110);
      targetY = clampPuppyY(minY + Math.floor(Math.random() * (maxY - minY)));
      return;
    }

    puppy.classList.remove('is-idle');
    puppy.classList.add('is-walking');
    currentY = clampPuppyY(currentY + (diff > 0 ? 2.2 : -2.2));
    puppy.style.top = currentY + 'px';
  }, 30);

  puppy.addEventListener('mouseenter', () => {
    isHovered = true;
    spawnPuppyHeart();
    if (!box.classList.contains('open')) bubbleEl.classList.add('show');
  });

  puppy.addEventListener('mouseleave', () => {
    isHovered = false;
  });

  puppy.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragMoved = false;
    dragOffsetY = e.clientY - currentY;
    if (puppy.setPointerCapture) puppy.setPointerCapture(e.pointerId);
  });

  puppy.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const nextY = clampPuppyY(e.clientY - dragOffsetY);
    if (Math.abs(nextY - currentY) > 4) dragMoved = true;
    currentY = nextY;
    targetY = nextY;
    puppy.style.top = currentY + 'px';
    if (box.classList.contains('open')) syncChatBoxPosition();
  });

  puppy.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    pauseUntil = Date.now() + 4000;
    if (!dragMoved) {
      spawnPuppyHeart();
      bubbleEl.classList.remove('show');
      syncChatBoxPosition();
      box.classList.toggle('open');
      if (box.classList.contains('open')) inputEl.focus();
    }
  });

  window.addEventListener('resize', () => {
    currentY = clampPuppyY(currentY);
    puppy.style.top = currentY + 'px';
    if (box.classList.contains('open')) syncChatBoxPosition();
  });

  document.getElementById('cunAiClose').addEventListener('click', () => {
    box.classList.remove('open');
  });

  document.getElementById('cunAiClear').addEventListener('click', () => {
    aiHistory.length = 0;
    msgsEl.innerHTML = welcomeHtml;
    spawnPuppyHeart();
  });

  function appendAiMessage(sender, rawText, isTyping) {
    const row = document.createElement('div');
    row.className = 'ai-msg-row ' + sender;

    if (sender === 'bot') {
      const badge = document.createElement('div');
      badge.className = 'ai-bot-mini-badge';
      badge.textContent = '🐾';
      row.appendChild(badge);
    }

    const div = document.createElement('div');
    div.className = 'ai-msg ' + sender;

    if (isTyping) {
      div.innerHTML = '<div class="ai-typing-dots"><span></span><span></span><span></span></div>';
    } else if (sender === 'user') {
      div.textContent = rawText;
    } else {
      const openMatch = String(rawText).match(/\[OPEN:([a-zA-Z0-9_-]+)\]/);
      const buffMatch = String(rawText).match(/\[BUFF:([a-zA-Z0-9_-]+):([a-zA-Z0-9_-]+)\]/);
      const cleanText = String(rawText)
        .replace(/\[OPEN:[a-zA-Z0-9_-]+\]/g, '')
        .replace(/\[BUFF:[a-zA-Z0-9_-]+:[a-zA-Z0-9_-]+\]/g, '')
        .trim();

      div.innerHTML = escapeHtml(cleanText).replace(/\n/g, '<br>');

      if (openMatch && openMatch[1]) {
        const prodId = openMatch[1];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-open-pkg-btn';
        btn.textContent = ' Mở & Đặt gói này ngay';
        btn.addEventListener('click', () => {
          box.classList.remove('open');
          openProductModal(prodId);
        });
        div.appendChild(document.createElement('br'));
        div.appendChild(btn);
      } else if (buffMatch && buffMatch[1] && buffMatch[2]) {
        const platform = buffMatch[1];
        const itemId = buffMatch[2];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-open-pkg-btn';
        btn.textContent = ' Mở bảng đặt Buff ngay';
        btn.addEventListener('click', () => {
          box.classList.remove('open');
          openBuffModal(platform, itemId);
        });
        div.appendChild(document.createElement('br'));
        div.appendChild(btn);
      }
    }

    row.appendChild(div);
    msgsEl.appendChild(row);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return row;
  }

  async function sendAiQuestion(question) {
    const q = String(question || '').trim();
    if (!q) return;
    appendAiMessage('user', q, false);
    const loadingEl = appendAiMessage('bot', '', true);

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          history: aiHistory.slice(-6),
          catalog: buildCatalogContextForAI(),
          userContext: buildUserContextForAI()
        })
      });
      const data = await res.json();
      const replyText = (data && data.reply) || 'Bạn vui lòng thử lại sau giây lát nhé!';
      loadingEl.remove();
      appendAiMessage('bot', replyText, false);
      spawnPuppyHeart();

      aiHistory.push({ role: 'user', text: q });
      aiHistory.push({ role: 'model', text: replyText });
    } catch (err) {
      loadingEl.remove();
      appendAiMessage('bot', 'Mạng hơi yếu, bạn thử gửi lại câu hỏi nhé!', false);
    }
  }

  document.getElementById('cunAiForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl.value;
    inputEl.value = '';
    sendAiQuestion(val);
  });

  box.querySelectorAll('.cun-ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      sendAiQuestion(chip.getAttribute('data-q'));
    });
  });
}

// === 3. VOUCHER GIFTCODE GIẢM GIÁ THEO % ===
function getActivePercentVoucher() {
  try {
    const raw = localStorage.getItem('cunstore_active_voucher');
    if (!raw) return null;
    const v = JSON.parse(raw);
    if (!v || v.type !== 'percent' || !v.percent) return null;
    return v;
  } catch (e) {
    return null;
  }
}

function setActivePercentVoucher(voucherObj) {
  if (!voucherObj) {
    localStorage.removeItem('cunstore_active_voucher');
  } else {
    localStorage.setItem('cunstore_active_voucher', JSON.stringify(voucherObj));
  }
}

function computeVoucherDiscount(subtotal) {
  const v = getActivePercentVoucher();
  if (!v || subtotal <= 0) return 0;
  const rawDisc = Math.floor((subtotal * Number(v.percent)) / 100);
  const maxD = Number(v.maxDiscount) || rawDisc;
  return Math.min(subtotal, Math.min(rawDisc, maxD));
}

  function init() {
    initTheme();
    syncCurrentUser();
    renderHeader();
    renderFeaturedStrip();
    renderCategoryPills();
    renderProducts();
    renderBuffSection();
    syncServerState();

    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
      renderBuffSection();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderProducts();
    });

    document.getElementById('closeProductModal').addEventListener('click', closeProductModal);
    document.getElementById('orderQty').addEventListener('input', updateOrderSummary);
    document.getElementById('orderForm').addEventListener('submit', handleConfirmOrder);
    document.getElementById('productModal').addEventListener('click', (e) => {
      if (e.target.id === 'productModal') closeProductModal();
    });

    document.getElementById('closeBuffModal').addEventListener('click', closeBuffModal);
    document.getElementById('buffQty').addEventListener('input', updateBuffSummary);
    document.getElementById('buffForm').addEventListener('submit', handleConfirmBuff);
    document.getElementById('buffModal').addEventListener('click', (e) => {
      if (e.target.id === 'buffModal') closeBuffModal();
    });

    document.getElementById('closeAuthModal').addEventListener('click', closeAuthModal);
    document.getElementById('authTabLogin').addEventListener('click', () => switchAuthTab('login'));
    document.getElementById('authTabRegister').addEventListener('click', () => switchAuthTab('register'));
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('authModal').addEventListener('click', (e) => {
      if (e.target.id === 'authModal') closeAuthModal();
    });

    document.getElementById('depositOpenLoginBtn').addEventListener('click', () => openAuthModal('login'));
    document.getElementById('profileOpenLoginBtn').addEventListener('click', () => openAuthModal('login'));

    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.preset, 10);
        document.getElementById('depositAmountInput').value = val;
        document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateQrPreview();
      });
    });

    document.getElementById('depositAmountInput').addEventListener('input', updateQrPreview);
    document.getElementById('depositForm').addEventListener('submit', handleCreateDeposit);
    document.getElementById('copyBankAccBtn').addEventListener('click', () =>
      copyText(window.STORE_CONFIG.bank.accountNumber, 'số tài khoản')
    );
    document.getElementById('copyNoteBtn').addEventListener('click', () => {
      copyText(document.getElementById('depositTransferNote').textContent, 'nội dung chuyển khoản');
    });
    document.getElementById('cancelWaitBtn').addEventListener('click', () => {
      stopPolling();
      state.activePendingTx = null;
      renderWaitingBox();
    });

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('quickCskhBtn').addEventListener('click', () => switchView('cskh'));
    document.getElementById('giftcodeForm').addEventListener('submit', handleRedeemGiftcode);
    document.getElementById('exportBackupBtn').addEventListener('click', exportBackup);
    document.getElementById('importBackupInput').addEventListener('change', (e) => {
      importBackup(e.target.files[0]);
      e.target.value = '';
    });

  document.getElementById('copyZaloSupportBtn').addEventListener('click', () =>
    copyText(window.STORE_CONFIG.zaloPhone, 'Zalo Admin')
  );

  const avatarInput = document.createElement('input');
  avatarInput.type = 'file';
  avatarInput.accept = 'image/*';
  avatarInput.style.display = 'none';
  document.body.appendChild(avatarInput);
  avatarInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) handleAvatarUpload(e.target.files[0]);
    e.target.value = '';
  });
  const profAvatarEl = document.getElementById('profAvatar');
  if (profAvatarEl) {
    profAvatarEl.addEventListener('click', () => {
      if (state.currentUser) avatarInput.click();
    });
  }

  initLiveSocialProof();
  initLockScreenPushUI();
  initCunAIWidget();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

window.addEventListener('DOMContentLoaded', init);
})();