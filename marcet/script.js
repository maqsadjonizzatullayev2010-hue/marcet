/**
 * AURA storefront (vanilla JS, no dependencies).
 * Sections: data, state & storage, rendering, overlays, cart, checkout, events.
 */
(() => {
  'use strict';

  /* ======================================================================
     1. Data
     ====================================================================== */
  const FREE_SHIPPING_AT = 150;
  const SHIPPING_FEE = 12;
  const MAX_QTY = 10;
  const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Footwear', 'Accessories'];

  /** Builds a sized, cropped Unsplash URL. */
  const photo = (id, width = 600) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&h=${width}&q=80`;

  const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const SHOE_SIZES = ['US 7', 'US 8', 'US 9', 'US 10', 'US 11'];

  // Array order is the "Featured" sort order. `was` marks a discounted item.
  const PRODUCTS = [
    { id: 'halo-headphones', title: 'Halo Wireless Headphones', category: 'Electronics', price: 249, was: 299, rating: 4.8, reviews: 1284,
      tags: ['audio', 'wireless', 'noise cancelling'], image: '1505740420928-5e560c06d30e',
      description: 'Over-ear headphones with adaptive noise cancelling, 40 hours of battery life and soft memory-foam cushions for all-day listening.',
      colors: ['Black', 'Sand'], sizes: [] },
    { id: 'velocity-runner', title: 'Velocity Road Runner', category: 'Footwear', price: 139, rating: 4.7, reviews: 932,
      tags: ['running', 'sneakers', 'sport'], image: '1542291026-7eec264c27ff',
      description: 'A responsive daily trainer with a breathable knit upper, cushioned foam midsole and grippy rubber outsole.',
      colors: ['Red', 'Black'], sizes: SHOE_SIZES },
    { id: 'meridian-watch', title: 'Meridian Classic Watch', category: 'Accessories', price: 189, rating: 4.6, reviews: 411,
      tags: ['watch', 'analog', 'gift'], image: '1523275335684-37898b6baf30',
      description: 'A clean, understated timepiece with a matte dial, scratch-resistant glass and 5 ATM water resistance.',
      colors: ['White', 'Graphite'], sizes: [] },
    { id: 'essential-tee', title: 'Essential Heavyweight Tee', category: 'Apparel', price: 38, rating: 4.5, reviews: 2107,
      tags: ['t-shirt', 'cotton', 'basics'], image: '1521572163474-6864f9cf17ab',
      description: 'Cut from 240 gsm organic cotton with a relaxed shoulder and a collar that keeps its shape wash after wash.',
      colors: ['White', 'Black', 'Stone'], sizes: APPAREL_SIZES },
    { id: 'pulse-smartwatch', title: 'Pulse Smartwatch', category: 'Electronics', price: 329, rating: 4.7, reviews: 768,
      tags: ['wearable', 'fitness', 'smart watch'], image: '1546868871-7041f2a55e12',
      description: 'Heart-rate, sleep and workout tracking on a bright always-on display, with up to five days on a charge.',
      colors: ['Silver', 'Midnight'], sizes: ['S/M', 'M/L'] },
    { id: 'transit-backpack', title: 'Transit Everyday Backpack', category: 'Accessories', price: 98, was: 120, rating: 4.8, reviews: 654,
      tags: ['bag', 'travel', 'laptop'], image: '1553062407-98eeb64c6a62',
      description: 'A weather-resistant 22 L pack with a padded 16-inch laptop sleeve, hidden back pocket and luggage pass-through.',
      colors: ['Charcoal', 'Olive'], sizes: [] },
    { id: 'cloud-hoodie', title: 'Cloud Fleece Hoodie', category: 'Apparel', price: 84, rating: 4.6, reviews: 1189,
      tags: ['hoodie', 'fleece', 'warm'], image: '1556821840-3a63f95609a7',
      description: 'Brushed-back fleece with a double-lined hood and roomy kangaroo pocket. Soft from the first wear.',
      colors: ['Black', 'Heather Grey'], sizes: APPAREL_SIZES },
    { id: 'court-sneaker', title: 'Court Heritage Sneaker', category: 'Footwear', price: 112, was: 140, rating: 4.4, reviews: 523,
      tags: ['sneakers', 'retro', 'casual'], image: '1595950653106-6c9ebd614d3a',
      description: 'A retro court silhouette with layered leather, a padded collar and a durable cupsole.',
      colors: ['Multi', 'White'], sizes: SHOE_SIZES },
    { id: 'echo-speaker', title: 'Echo Portable Speaker', category: 'Electronics', price: 129, was: 159, rating: 4.5, reviews: 887,
      tags: ['audio', 'bluetooth', 'waterproof'], image: '1608043152269-423dbba4e7e1',
      description: 'Room-filling 360-degree sound in an IP67 waterproof body, with 18 hours of playtime.',
      colors: ['Black', 'Slate'], sizes: [] },
    { id: 'solstice-sunglasses', title: 'Solstice Sunglasses', category: 'Accessories', price: 76, rating: 4.3, reviews: 298,
      tags: ['eyewear', 'summer', 'uv'], image: '1572635196237-14b3f281503f',
      description: 'Lightweight acetate frames with polarized lenses and full UV400 protection.',
      colors: ['Black', 'Tortoise'], sizes: [] },
    { id: 'atlas-bomber', title: 'Atlas Bomber Jacket', category: 'Apparel', price: 168, rating: 4.7, reviews: 342,
      tags: ['jacket', 'outerwear'], image: '1591047139829-d91aecb6caea',
      description: 'A water-repellent shell with light insulation, ribbed trims and two-way zip. Built for in-between weather.',
      colors: ['Rust', 'Navy'], sizes: APPAREL_SIZES },
    { id: 'drift-trainer', title: 'Drift Low Trainer', category: 'Footwear', price: 96, rating: 4.5, reviews: 476,
      tags: ['sneakers', 'everyday', 'comfort'], image: '1549298916-b41d501d3772',
      description: 'An easy low-top with a suede-trimmed upper and a lightweight cushioned sole for long days on foot.',
      colors: ['Tan', 'Grey'], sizes: SHOE_SIZES },
  ];

  const byId = new Map(PRODUCTS.map((p) => [p.id, p]));

  /* ======================================================================
     2. State & persistence
     ====================================================================== */
  const KEYS = { cart: 'aura.cart', wishlist: 'aura.wishlist' };

  /** Reads JSON from localStorage; returns [] if missing, corrupt or blocked. */
  function load(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return Array.isArray(value) ? value : [];
    } catch {
      return [];
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Private mode or full storage: the store still works for this visit. */
    }
  }

  // Stored data is untrusted: keep only entries that match the catalogue.
  const loadCart = () => load(KEYS.cart).filter((line) => {
    const p = line && byId.get(line.id);
    return p && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= MAX_QTY &&
      p.colors.includes(line.color) && (p.sizes.length ? p.sizes.includes(line.size) : line.size === '');
  });
  const loadWishlist = () => new Set(load(KEYS.wishlist).filter((id) => byId.has(id)));

  const state = {
    category: 'All',
    sort: 'featured',
    query: '',
    wishlistOnly: false,
    cart: loadCart(),
    wishlist: loadWishlist(),
  };

  /* ======================================================================
     Helpers
     ====================================================================== */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format;
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lineKey = (line) => `${line.id}|${line.size}|${line.color}`;

  const els = {
    grid: $('#productGrid'), pills: $('#categoryPills'), sort: $('#sortSelect'),
    search: $('#searchInput'), resultCount: $('#resultCount'), shop: $('#shop'),
    empty: $('#emptyState'), emptyTitle: $('#emptyTitle'), emptyText: $('#emptyText'),
    wishlistBtn: $('#wishlistBtn'), wishlistCount: $('#wishlistCount'),
    cartBtn: $('#cartBtn'), cartCount: $('#cartCount'),
    backdrop: $('#backdrop'), quickView: $('#quickView'), quickViewBody: $('#quickViewBody'),
    drawer: $('#cartDrawer'), cartItems: $('#cartItems'), subtotal: $('#cartSubtotal'),
    shipping: $('#shipping'), shippingText: $('#shippingText'), shippingBar: $('#shippingBar'),
    checkoutBtn: $('#checkoutBtn'), checkout: $('#checkout'), checkoutForm: $('#checkoutForm'),
    success: $('#checkoutSuccess'), form: $('#shippingForm'), toast: $('#toast'),
  };

  /* ======================================================================
     3. Catalogue rendering
     ====================================================================== */
  const priceHTML = (p) =>
    `<span>${money(p.price)}</span>${p.was ? `<s aria-label="Was ${money(p.was)}">${money(p.was)}</s>` : ''}`;

  const ratingHTML = (p) => `
    <div class="rating">
      <span class="stars" style="--fill:${(p.rating / 5) * 100}%" role="img" aria-label="Rated ${p.rating} out of 5"></span>
      <span>${p.rating} (${p.reviews.toLocaleString('en-US')})</span>
    </div>`;

  const wishLabel = (p) =>
    `${state.wishlist.has(p.id) ? 'Remove' : 'Add'} ${p.title} ${state.wishlist.has(p.id) ? 'from' : 'to'} wishlist`;

  const cardHTML = (p) => `
    <article class="card" data-id="${p.id}">
      <div class="card__media">
        <span class="card__image"><img src="${photo(p.image)}" alt="${p.title}" loading="lazy" width="600" height="600"></span>
        ${p.was ? `<span class="badge">-${Math.round((1 - p.price / p.was) * 100)}%</span>` : ''}
        <button type="button" class="icon-btn wish" data-wish="${p.id}"
          aria-pressed="${state.wishlist.has(p.id)}" aria-label="${wishLabel(p)}">
          <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>
        </button>
        <button type="button" class="card__quick" data-quickview="${p.id}" aria-label="Quick view ${p.title}">Quick View</button>
      </div>
      <div class="card__body">
        <p class="card__tag">${p.category}</p>
        <h3 class="card__title"><button type="button" data-quickview="${p.id}">${p.title}</button></h3>
        ${ratingHTML(p)}
        <p class="price">${priceHTML(p)}</p>
        <button type="button" class="btn btn--primary" data-add="${p.id}">Add to Cart</button>
      </div>
    </article>`;

  /** Applies wishlist view, category, search and sort to the catalogue. */
  function visibleProducts() {
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    const list = PRODUCTS.filter((p) => {
      const haystack = `${p.title} ${p.tags.join(' ')}`.toLowerCase();
      return (!state.wishlistOnly || state.wishlist.has(p.id)) &&
        (state.category === 'All' || p.category === state.category) &&
        words.every((w) => haystack.includes(w));
    });
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    return list;
  }

  function renderGrid() {
    const list = visibleProducts();
    els.grid.innerHTML = list.map(cardHTML).join('');
    els.resultCount.textContent =
      `${state.wishlistOnly ? 'Wishlist: ' : ''}${list.length} ${list.length === 1 ? 'product' : 'products'}`;

    els.empty.hidden = list.length > 0;
    if (list.length) return;
    const emptyWishlist = state.wishlistOnly && state.wishlist.size === 0;
    els.emptyTitle.textContent = emptyWishlist ? 'Your wishlist is empty' : 'Nothing found';
    els.emptyText.textContent = emptyWishlist
      ? 'Tap the heart on any product to save it here.'
      : state.query.trim()
        ? `No matches for "${state.query.trim()}" with the current filters.`
        : 'No products match the current filters.';
  }

  function renderPills() {
    els.pills.innerHTML = CATEGORIES.map((c) =>
      `<button type="button" class="pill" data-category="${c}" aria-pressed="${c === state.category}">${c}</button>`
    ).join('');
  }

  function renderWishlistCount() {
    els.wishlistCount.textContent = state.wishlist.size;
    els.wishlistCount.hidden = state.wishlist.size === 0;
  }

  function toggleWish(id) {
    const p = byId.get(id);
    state.wishlist.has(id) ? state.wishlist.delete(id) : state.wishlist.add(id);
    save(KEYS.wishlist, [...state.wishlist]);
    renderWishlistCount();

    // Update the button in place so keyboard focus is not lost.
    const button = $(`[data-wish="${id}"]`, els.grid);
    if (state.wishlistOnly) {
      renderGrid();
      els.wishlistBtn.focus();
    } else if (button) {
      button.setAttribute('aria-pressed', state.wishlist.has(id));
      button.setAttribute('aria-label', wishLabel(p));
    }
    showToast(state.wishlist.has(id) ? `${p.title} saved to wishlist` : `${p.title} removed from wishlist`);
  }

  /* ======================================================================
     4. Overlays (quick view, drawer, checkout)
     Only one is open at a time. `inert` keeps focus inside the open one.
     ====================================================================== */
  let activeOverlay = null;
  let lastFocus = null;

  function openOverlay(panel) {
    if (!activeOverlay) lastFocus = document.activeElement;
    else setPanel(activeOverlay, false);

    activeOverlay = panel;
    setPanel(panel, true);
    els.backdrop.classList.add('is-open');
    document.body.classList.add('is-locked');
    $$('[data-page]').forEach((el) => { el.inert = true; });
    panel.scrollTop = 0;
    panel.focus({ preventScroll: true });
  }

  function closeOverlay() {
    if (!activeOverlay) return;
    setPanel(activeOverlay, false);
    activeOverlay = null;
    els.backdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    $$('[data-page]').forEach((el) => { el.inert = false; });
    // The opener may have been re-rendered; fall back to the bag button.
    (lastFocus && lastFocus.isConnected ? lastFocus : els.cartBtn).focus({ preventScroll: true });
  }

  function setPanel(panel, open) {
    panel.classList.toggle('is-open', open);
    panel.inert = !open;
  }

  /* ---------- Quick view ---------- */
  const optionGroup = (name, values, selected) => values.length ? `
    <fieldset class="options" data-option="${name}">
      <legend>${name === 'size' ? 'Size' : 'Color'}</legend>
      <div class="options__list">
        ${values.map((v) => `<button type="button" class="pill" data-value="${v}" aria-pressed="${v === selected}">${v}</button>`).join('')}
      </div>
    </fieldset>` : '';

  /** Default variant: first color, middle size. */
  const defaultVariant = (p) => ({
    color: p.colors[0],
    size: p.sizes.length ? p.sizes[Math.floor(p.sizes.length / 2)] : '',
  });

  function openQuickView(id) {
    const p = byId.get(id);
    const variant = defaultVariant(p);
    els.quickViewBody.innerHTML = `
      <div class="qv__media"><img src="${photo(p.image, 1000)}" alt="${p.title}"></div>
      <div class="qv__info" data-id="${p.id}">
        <p class="card__tag">${p.category}</p>
        <h2 id="qvTitle">${p.title}</h2>
        ${ratingHTML(p)}
        <p class="price">${priceHTML(p)}</p>
        <p class="muted">${p.description}</p>
        ${optionGroup('color', p.colors, variant.color)}
        ${optionGroup('size', p.sizes, variant.size)}
        <button type="button" class="btn btn--primary btn--block" id="qvAdd">Add to Cart</button>
      </div>`;
    openOverlay(els.quickView);
  }

  /* ======================================================================
     5. Cart
     ====================================================================== */
  const cartQty = () => state.cart.reduce((n, line) => n + line.qty, 0);
  const cartSubtotal = () => state.cart.reduce((sum, line) => sum + byId.get(line.id).price * line.qty, 0);
  const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE);

  /** Adds one unit. Returns false if the line is already at the limit. */
  function addToCart(id, { size, color } = defaultVariant(byId.get(id))) {
    const line = { id, size, color, qty: 1 };
    const existing = state.cart.find((l) => lineKey(l) === lineKey(line));
    if (existing && existing.qty >= MAX_QTY) {
      showToast(`Limit of ${MAX_QTY} per item reached`);
      return false;
    }
    existing ? existing.qty++ : state.cart.push(line);
    commitCart();
    showToast(`Added: ${byId.get(id).title} (${[color, size].filter(Boolean).join(', ')})`);
    return true;
  }

  /** delta of +1 / -1; a quantity of 0 removes the line. */
  function changeQty(key, delta) {
    const line = state.cart.find((l) => lineKey(l) === key);
    if (!line) return;
    line.qty = Math.min(MAX_QTY, line.qty + delta);
    if (line.qty <= 0) state.cart = state.cart.filter((l) => l !== line);
    commitCart();
  }

  function removeLine(key) {
    state.cart = state.cart.filter((l) => lineKey(l) !== key);
    commitCart();
  }

  function commitCart() {
    save(KEYS.cart, state.cart);
    renderCart();
  }

  const itemHTML = (line) => {
    const p = byId.get(line.id);
    return `
      <li class="item" data-key="${escapeHTML(lineKey(line))}">
        <img src="${photo(p.image, 160)}" alt="" width="76" height="76">
        <div>
          <div class="item__top"><p class="item__name">${p.title}</p><strong>${money(p.price * line.qty)}</strong></div>
          <p class="item__variant">${[line.color, line.size].filter(Boolean).join(' / ')}</p>
          <div class="item__bottom">
            <div class="qty">
              <button type="button" data-action="dec" aria-label="Decrease quantity of ${p.title}">−</button>
              <span aria-live="polite">${line.qty}</span>
              <button type="button" data-action="inc" aria-label="Increase quantity of ${p.title}" ${line.qty >= MAX_QTY ? 'disabled' : ''}>+</button>
            </div>
            <button type="button" class="remove" data-action="remove" aria-label="Remove ${p.title}">Remove</button>
          </div>
        </div>
      </li>`;
  };

  function renderCart() {
    const qty = cartQty();
    const subtotal = cartSubtotal();
    const free = subtotal >= FREE_SHIPPING_AT;

    els.cartCount.textContent = qty;
    els.cartCount.hidden = qty === 0;
    els.cartBtn.setAttribute('aria-label', `Open shopping bag, ${qty} ${qty === 1 ? 'item' : 'items'}`);
    els.cartItems.innerHTML = qty
      ? state.cart.map(itemHTML).join('')
      : '<li class="drawer__empty">Your bag is empty.</li>';
    els.subtotal.textContent = money(subtotal);
    els.shipping.classList.toggle('is-free', free);
    els.shippingText.textContent = free
      ? 'You have unlocked free shipping.'
      : `Add ${money(FREE_SHIPPING_AT - subtotal)} more for Free Shipping`;
    els.shippingBar.value = Math.min(100, (subtotal / FREE_SHIPPING_AT) * 100);
    els.checkoutBtn.disabled = qty === 0;
  }

  /* ======================================================================
     6. Checkout
     ====================================================================== */
  const validators = {
    name: (v) => v.length >= 2 || 'Enter your full name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email, like name@example.com.',
    phone: (v) => (/^\+?[\d\s()-]+$/.test(v) && /^\d{7,15}$/.test(v.replace(/\D/g, ''))) || 'Enter a phone number with 7 to 15 digits.',
    address: (v) => v.length >= 5 || 'Enter your street address.',
    city: (v) => v.length >= 2 || 'Enter your city.',
    zip: (v) => /^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(v) || 'Enter a valid postal code.',
    country: (v) => v.length >= 2 || 'Enter your country.',
  };

  function validateField(input) {
    const result = validators[input.name](input.value.trim());
    const message = result === true ? '' : result;
    input.setAttribute('aria-invalid', Boolean(message));
    $('small', input.parentElement).textContent = message;
    return !message;
  }

  function renderSummary() {
    const subtotal = cartSubtotal();
    const shipping = shippingFor(subtotal);
    $('#summaryItems').innerHTML = state.cart.map((line) => {
      const p = byId.get(line.id);
      const variant = [line.color, line.size].filter(Boolean).join(', ');
      return `<li class="row"><span>${line.qty} × ${p.title} <span class="muted">(${variant})</span></span><span>${money(p.price * line.qty)}</span></li>`;
    }).join('');
    $('#sumSubtotal').textContent = money(subtotal);
    $('#sumShipping').textContent = shipping ? money(shipping) : 'Free';
    $('#sumTotal').textContent = money(subtotal + shipping);
  }

  function openCheckout() {
    if (!state.cart.length) return;
    els.checkoutForm.hidden = false;
    els.success.hidden = true;
    els.checkout.setAttribute('aria-labelledby', 'checkoutTitle');
    renderSummary();
    openOverlay(els.checkout);
  }

  /** Demo only: nothing is sent anywhere and shipping details are not stored. */
  function placeOrder(event) {
    event.preventDefault();
    if (!state.cart.length) return;

    const inputs = $$('input', els.form);
    const invalid = inputs.filter((input) => !validateField(input));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    const data = new FormData(els.form);
    $('#orderNumber').textContent = `AU-${Date.now().toString(36).toUpperCase()}`;
    // textContent keeps user input from being interpreted as HTML.
    $('#successText').textContent =
      `Thank you, ${data.get('name').trim()}. Your total was ${$('#sumTotal').textContent}. ` +
      'This is a demo store, so no payment was taken and nothing will ship.';

    state.cart = [];
    commitCart();
    els.form.reset();
    inputs.forEach((input) => input.removeAttribute('aria-invalid'));
    els.checkoutForm.hidden = true;
    els.success.hidden = false;
    els.checkout.setAttribute('aria-labelledby', 'successTitle');
    els.checkout.scrollTop = 0;
    $('#successTitle').focus();
  }

  /* ======================================================================
     UI feedback
     ====================================================================== */
  let toastTimer;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('is-visible'), 2200);
  }

  const addedTimers = new WeakMap();
  function flashAdded(button) {
    clearTimeout(addedTimers.get(button));
    button.textContent = 'Added ✓';
    button.classList.add('is-added');
    addedTimers.set(button, setTimeout(() => {
      button.textContent = 'Add to Cart';
      button.classList.remove('is-added');
    }, 1400));
  }

  /* ======================================================================
     7. Events (delegated, so re-rendered elements need no new listeners)
     ====================================================================== */
  document.addEventListener('click', (event) => {
    const quick = event.target.closest('[data-quickview]');
    if (quick) return openQuickView(quick.dataset.quickview);

    const wish = event.target.closest('[data-wish]');
    if (wish) return toggleWish(wish.dataset.wish);

    const add = event.target.closest('[data-add]');
    if (add) {
      if (addToCart(add.dataset.add)) flashAdded(add);
      return;
    }

    if (event.target.closest('[data-close]') || event.target === els.backdrop) return closeOverlay();

    // A click anywhere else on a card also opens the quick view.
    const card = event.target.closest('.card');
    if (card) openQuickView(card.dataset.id);
  });

  els.quickViewBody.addEventListener('click', (event) => {
    const option = event.target.closest('[data-value]');
    if (option) {
      $$('[data-value]', option.closest('.options')).forEach((b) =>
        b.setAttribute('aria-pressed', b === option));
      return;
    }
    const add = event.target.closest('#qvAdd');
    if (!add) return;
    const selected = (name) =>
      $(`[data-option="${name}"] [aria-pressed="true"]`, els.quickViewBody)?.dataset.value ?? '';
    const id = add.closest('[data-id]').dataset.id;
    if (addToCart(id, { size: selected('size'), color: selected('color') })) flashAdded(add);
  });

  els.cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const { key } = button.closest('.item').dataset;
    const { action } = button.dataset;

    if (action === 'remove') removeLine(key);
    else changeQty(key, action === 'inc' ? 1 : -1);

    // The list was re-rendered: put focus back where it was.
    const item = $$('.item', els.cartItems).find((el) => el.dataset.key === key);
    const target = item && $(`[data-action="${action}"]:not(:disabled)`, item);
    (target || els.drawer).focus({ preventScroll: true });
  });

  els.pills.addEventListener('click', (event) => {
    const pill = event.target.closest('[data-category]');
    if (!pill) return;
    state.category = pill.dataset.category;
    $$('.pill', els.pills).forEach((b) => b.setAttribute('aria-pressed', b === pill));
    renderGrid();
  });

  els.sort.addEventListener('change', () => {
    state.sort = els.sort.value;
    renderGrid();
  });

  els.search.addEventListener('input', () => {
    state.query = els.search.value;
    renderGrid();
    // Bring results into view if the hero is still covering them.
    if (state.query && els.grid.getBoundingClientRect().top > window.innerHeight * 0.6) {
      els.shop.scrollIntoView({ block: 'start' });
    }
  });

  els.wishlistBtn.addEventListener('click', () => {
    state.wishlistOnly = !state.wishlistOnly;
    els.wishlistBtn.setAttribute('aria-pressed', state.wishlistOnly);
    els.wishlistBtn.setAttribute('aria-label', state.wishlistOnly ? 'Show all products' : 'Show wishlist');
    renderGrid();
    if (state.wishlistOnly) els.shop.scrollIntoView();
  });

  $('#resetBtn').addEventListener('click', () => {
    Object.assign(state, { category: 'All', query: '', wishlistOnly: false });
    els.search.value = '';
    els.wishlistBtn.setAttribute('aria-pressed', 'false');
    els.wishlistBtn.setAttribute('aria-label', 'Show wishlist');
    renderPills();
    renderGrid();
  });

  $('#shopNowBtn').addEventListener('click', () => els.shop.scrollIntoView({ behavior: 'smooth' }));
  els.cartBtn.addEventListener('click', () => openOverlay(els.drawer));
  els.checkoutBtn.addEventListener('click', openCheckout);
  els.form.addEventListener('submit', placeOrder);

  // Validate on leaving a filled field, then live while it is being corrected.
  els.form.addEventListener('focusout', (event) => {
    if (event.target.matches('input') && event.target.value) validateField(event.target);
  });
  els.form.addEventListener('input', (event) => {
    if (event.target.getAttribute('aria-invalid') === 'true') validateField(event.target);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activeOverlay) closeOverlay();
  });

  // Swap any photo that fails to load for a neutral placeholder.
  const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#eef0f3"/>' +
    '<text x="200" y="208" text-anchor="middle" font-family="sans-serif" font-size="28" letter-spacing="6" fill="#9ca3af">AURA</text></svg>');
  const usePlaceholder = (img) => {
    if (img.src !== PLACEHOLDER) img.src = PLACEHOLDER;
  };
  document.addEventListener('error', (event) => {
    if (event.target instanceof HTMLImageElement) usePlaceholder(event.target);
  }, true);

  // Keep several open tabs in step.
  window.addEventListener('storage', (event) => {
    if (event.key !== null && !Object.values(KEYS).includes(event.key)) return;
    state.cart = loadCart();
    state.wishlist = loadWishlist();
    renderWishlistCount();
    renderCart();
    renderGrid();
    if (activeOverlay === els.checkout && els.success.hidden) {
      state.cart.length ? renderSummary() : closeOverlay();
    }
  });

  /* ---------- Initial render ---------- */
  const hero = byId.get('halo-headphones');
  $('#heroImage').src = photo(hero.image, 1200);
  $('#heroPrice').textContent = money(hero.price);
  renderPills();
  renderGrid();
  renderWishlistCount();
  renderCart();
})();