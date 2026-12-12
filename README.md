<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="AURA: considered electronics, apparel, footwear and accessories.">
  <meta name="theme-color" content="#F9FAFB">
  <title>AURA | Considered Essentials</title>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23111827'/%3E%3Ccircle cx='16' cy='16' r='7' fill='none' stroke='%23fff' stroke-width='3'/%3E%3C/svg%3E">
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <!-- SVG icon sprite, reused throughout the page -->
  <svg xmlns="http://www.w3.org/2000/svg" hidden>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></symbol>
    <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.500-4.600-9-9.300C2 7.500 4 4.500 7.200 4.500c2 0 3.600 1.100 4.800 2.800 1.200-1.700 2.800-2.800 4.800-2.800C20 4.500 22 7.500 21 10.700 19.500 15.400 12 20 12 20Z"/></symbol>
    <symbol id="i-bag" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  </svg>

  <!-- ===== Sticky header ===== -->
  <header class="header" data-page>
    <div class="container header__inner">
      <a href="#top" class="logo">AURA<span>.</span></a>

      <div class="search" role="search">
        <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
        <input type="search" id="searchInput" placeholder="Search products or tags" aria-label="Search products" autocomplete="off">
      </div>

      <div class="header__actions">
        <button type="button" class="icon-btn" id="wishlistBtn" aria-pressed="false" aria-label="Show wishlist">
          <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>
          <span class="count" id="wishlistCount" hidden>0</span>
        </button>
        <button type="button" class="icon-btn" id="cartBtn" aria-label="Open shopping bag">
          <svg class="icon" aria-hidden="true"><use href="#i-bag"/></svg>
          <span class="count" id="cartCount" hidden>0</span>
        </button>
      </div>
    </div>
  </header>

  <main id="top" data-page>
    <!-- ===== Hero ===== -->
    <section class="container hero" aria-labelledby="heroTitle">
      <div class="hero__copy">
        <p class="eyebrow">New this season</p>
        <h1 id="heroTitle">Sound, without the noise.</h1>
        <p class="hero__text">Meet the Halo Wireless: adaptive noise cancelling, 40-hour battery life and a fit you forget you are wearing.</p>
        <div class="hero__actions">
          <button type="button" class="btn btn--primary" id="shopNowBtn">Shop Now</button>
          <button type="button" class="btn btn--ghost" data-quickview="halo-headphones">View Halo</button>
        </div>
      </div>
      <button type="button" class="hero__media" data-quickview="halo-headphones" aria-label="Quick view Halo Wireless Headphones">
        <img id="heroImage" alt="Halo Wireless Headphones">
        <span class="hero__tag">Halo Wireless <strong id="heroPrice"></strong></span>
      </button>
    </section>

    <!-- ===== Shop ===== -->
    <section class="container shop" id="shop" aria-labelledby="shopTitle">
      <div class="shop__head">
        <h2 id="shopTitle">The collection</h2>
        <p class="muted" id="resultCount" aria-live="polite"></p>
      </div>

      <div class="toolbar">
        <div class="pills" id="categoryPills" role="group" aria-label="Filter by category"></div>
        <label class="sort">
          <span>Sort</span>
          <select id="sortSelect">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </label>
      </div>

      <div class="grid" id="productGrid"></div>

      <div class="empty" id="emptyState" hidden>
        <h3 id="emptyTitle">Nothing found</h3>
        <p class="muted" id="emptyText"></p>
        <button type="button" class="btn btn--ghost" id="resetBtn">Show all products</button>
      </div>
    </section>
  </main>

  <footer class="footer" data-page>
    <div class="container">
      <p class="logo">AURA<span>.</span></p>
      <p class="muted">Demo storefront. No real orders or payments are processed.</p>
    </div>
  </footer>

  <!-- Shared backdrop for every overlay -->
  <div class="backdrop" id="backdrop"></div>

  <!-- ===== Quick view modal ===== -->
  <div class="modal modal--wide" id="quickView" role="dialog" aria-modal="true" aria-labelledby="qvTitle" tabindex="-1" inert>
    <button type="button" class="icon-btn modal__close" data-close aria-label="Close">
      <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
    </button>
    <div id="quickViewBody" class="qv"></div>
  </div>

  <!-- ===== Cart drawer ===== -->
  <aside class="drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartTitle" tabindex="-1" inert>
    <div class="drawer__head">
      <h2 id="cartTitle">Your bag</h2>
      <button type="button" class="icon-btn" data-close aria-label="Close bag">
        <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
      </button>
    </div>

    <div class="shipping" id="shipping">
      <p id="shippingText"></p>
      <progress id="shippingBar" value="0" max="100" aria-label="Progress to free shipping"></progress>
    </div>

    <ul class="drawer__items" id="cartItems"></ul>

    <div class="drawer__foot">
      <div class="row row--total"><span>Subtotal</span><strong id="cartSubtotal">$0.00</strong></div>
      <button type="button" class="btn btn--primary btn--block" id="checkoutBtn">Proceed to Checkout</button>
    </div>
  </aside>

  <!-- ===== Checkout modal ===== -->
  <div class="modal" id="checkout" role="dialog" aria-modal="true" aria-labelledby="checkoutTitle" tabindex="-1" inert>
    <button type="button" class="icon-btn modal__close" data-close aria-label="Close">
      <svg class="icon" aria-hidden="true"><use href="#i-close"/></svg>
    </button>

    <div class="checkout" id="checkoutForm">
      <h2 id="checkoutTitle">Checkout</h2>

      <section class="summary" aria-label="Order summary">
        <ul id="summaryItems"></ul>
        <div class="row"><span>Subtotal</span><span id="sumSubtotal"></span></div>
        <div class="row"><span>Shipping</span><span id="sumShipping"></span></div>
        <div class="row row--total"><span>Total</span><strong id="sumTotal"></strong></div>
      </section>

      <form id="shippingForm" novalidate>
        <h3>Shipping details</h3>
        <div class="fields">
          <label class="field field--full">Full name
            <input name="name" autocomplete="name" required>
            <small></small>
          </label>
          <label class="field">Email
            <input name="email" type="email" autocomplete="email" required>
            <small></small>
          </label>
          <label class="field">Phone
            <input name="phone" type="tel" autocomplete="tel" required>
            <small></small>
          </label>
          <label class="field field--full">Street address
            <input name="address" autocomplete="street-address" required>
            <small></small>
          </label>
          <label class="field">City
            <input name="city" autocomplete="address-level2" required>
            <small></small>
          </label>
          <label class="field">Postal code
            <input name="zip" autocomplete="postal-code" required>
            <small></small>
          </label>
          <label class="field field--full">Country
            <input name="country" autocomplete="country-name" required>
            <small></small>
          </label>
        </div>
        <button type="submit" class="btn btn--primary btn--block">Place Order</button>
      </form>
    </div>

    <div class="success" id="checkoutSuccess" hidden>
      <div class="success__mark" aria-hidden="true">✓</div>
      <h2 id="successTitle" tabindex="-1">Order confirmed</h2>
      <p id="successText" class="muted"></p>
      <p>Order number <strong id="orderNumber"></strong></p>
      <button type="button" class="btn btn--primary" data-close>Continue shopping</button>
    </div>
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <noscript><p class="container">Please enable JavaScript to browse the store.</p></noscript>
</body>
</html>
/* ==========================================================================
   AURA storefront. Mobile-first: base rules target phones, media queries
   at the bottom scale the layout up for tablet and desktop.
   ========================================================================== */

/* ---------- Design tokens ---------- */
:root {
  --bg: #F9FAFB;
  --card: #FFFFFF;
  --text: #111827;
  --muted: #6B7280;
  --line: #E5E7EB;
  --accent: #4F46E5;
  --accent-dark: #4338CA;
  --accent-soft: #EEF2FF;
  --success: #047857;
  --danger: #DC2626;
  --radius: 12px;
  --shadow: 0 1px 2px rgba(17, 24, 39, .04), 0 4px 16px rgba(17, 24, 39, .06);
  --shadow-lg: 0 24px 60px rgba(17, 24, 39, .18);
  --ease: .25s ease;
}

/* ---------- Base ---------- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
body.is-locked { overflow: hidden; }
img { display: block; max-width: 100%; }
button, input, select { font: inherit; color: inherit; }
button { background: none; border: 0; cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .5; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
h1, h2, h3 { line-height: 1.15; letter-spacing: -.025em; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.muted { color: var(--muted); }
.container { width: 100%; max-width: 1240px; margin-inline: auto; padding-inline: 16px; }
.icon {
  width: 22px; height: 22px; flex: none;
  fill: none; stroke: currentColor; stroke-width: 1.7;
  stroke-linecap: round; stroke-linejoin: round;
}

/* ---------- Buttons ---------- */
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 46px; padding: 0 24px;
  border-radius: var(--radius); border: 1px solid transparent;
  font-weight: 600;
  transition: background var(--ease), border-color var(--ease), transform var(--ease);
}
.btn:not(:disabled):active { transform: scale(.98); }
.btn--primary { background: var(--accent); color: #fff; }
.btn--primary:not(:disabled):hover { background: var(--accent-dark); }
.btn--ghost { border-color: var(--line); background: var(--card); }
.btn--ghost:hover { border-color: var(--text); }
.btn--block { width: 100%; }
.btn.is-added { background: var(--success); border-color: var(--success); color: #fff; }
.btn.is-added:hover { background: var(--success); }

.icon-btn {
  position: relative;
  display: grid; place-items: center;
  width: 44px; height: 44px; border-radius: 50%;
  transition: background var(--ease), color var(--ease);
}
.icon-btn:hover { background: rgba(17, 24, 39, .06); }
.icon-btn[aria-pressed="true"] { color: var(--accent); background: var(--accent-soft); }
.icon-btn[aria-pressed="true"] .icon { fill: currentColor; }
.count {
  position: absolute; top: 2px; right: 0;
  min-width: 18px; height: 18px; padding: 0 5px;
  border-radius: 9px;
  background: var(--accent); color: #fff;
  font-size: 11px; font-weight: 700; line-height: 18px;
}

/* ---------- Header ---------- */
.header {
  position: sticky; top: 0; z-index: 20;
  background: rgba(249, 250, 251, .85);
  -webkit-backdrop-filter: saturate(180%) blur(14px);
  backdrop-filter: saturate(180%) blur(14px);
  border-bottom: 1px solid var(--line);
}
.header__inner {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 8px 16px; padding-block: 10px;
}
.logo { font-size: 1.35rem; font-weight: 800; letter-spacing: .12em; }
.logo span { color: var(--accent); }
.header__actions { display: flex; gap: 4px; }
.search {
  order: 3; flex-basis: 100%; min-width: 0;
  display: flex; align-items: center; gap: 10px;
  padding: 0 14px; height: 44px;
  background: var(--card); border: 1px solid var(--line); border-radius: var(--radius);
  color: var(--muted);
  transition: border-color var(--ease), box-shadow var(--ease);
}
.search:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; color: var(--text); font-size: 16px; }

/* ---------- Hero ---------- */
.hero { display: grid; grid-template-columns: minmax(0, 1fr); gap: 24px; padding-top: 32px; padding-bottom: 8px; }
.hero__copy { align-self: center; }
.eyebrow { color: var(--accent); font-weight: 700; font-size: .78rem; letter-spacing: .14em; text-transform: uppercase; }
.hero h1 { font-size: clamp(2.4rem, 8vw, 4.4rem); margin: 12px 0 16px; }
.hero__text { color: var(--muted); font-size: 1.05rem; max-width: 46ch; }
.hero__actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.hero__media {
  position: relative; overflow: hidden;
  border-radius: var(--radius); box-shadow: var(--shadow);
  aspect-ratio: 4 / 3; background: #eef0f3;
}
.hero__media img { width: 100%; height: 100%; object-fit: cover; transition: transform .6s ease; }
.hero__media:hover img { transform: scale(1.04); }
.hero__tag {
  position: absolute; left: 16px; bottom: 16px;
  display: flex; gap: 12px; padding: 10px 16px;
  background: rgba(255, 255, 255, .92); border-radius: var(--radius);
  font-size: .9rem;
}

/* ---------- Shop toolbar ---------- */
.shop { padding-top: 48px; padding-bottom: 64px; scroll-margin-top: 110px; }
.shop__head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-bottom: 20px; }
.shop__head h2 { font-size: 1.75rem; }
.toolbar { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
.pills { display: flex; gap: 8px; overflow-x: auto; padding: 3px; scrollbar-width: none; }
.pills::-webkit-scrollbar { display: none; }
.pill {
  flex: none; min-height: 40px; padding: 0 18px;
  border: 1px solid var(--line); border-radius: 999px; background: var(--card);
  font-size: .9rem; font-weight: 500;
  transition: background var(--ease), color var(--ease), border-color var(--ease);
}
.pill:hover { border-color: var(--text); }
.pill[aria-pressed="true"] { background: var(--text); border-color: var(--text); color: #fff; }
.sort { display: flex; align-items: center; gap: 10px; font-size: .9rem; color: var(--muted); }
.sort select {
  flex: 1; min-height: 40px; padding: 0 12px;
  border: 1px solid var(--line); border-radius: var(--radius); background: var(--card);
  color: var(--text); cursor: pointer;
}

/* ---------- Product grid ---------- */
.grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; }
.card {
  display: flex; flex-direction: column;
  background: var(--card); border-radius: var(--radius);
  box-shadow: var(--shadow); overflow: hidden; cursor: pointer;
  transition: transform var(--ease), box-shadow var(--ease);
}
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(17, 24, 39, .1); }
.card__media { position: relative; aspect-ratio: 1; background: #eef0f3; overflow: hidden; }
.card__image { display: block; width: 100%; height: 100%; }
.card__image img { width: 100%; height: 100%; object-fit: cover; transition: transform .5s ease; }
.card:hover .card__image img { transform: scale(1.05); }
.badge {
  position: absolute; top: 10px; left: 10px;
  padding: 3px 9px; border-radius: 999px;
  background: var(--text); color: #fff; font-size: .72rem; font-weight: 700;
}
.wish {
  position: absolute; top: 8px; right: 8px;
  width: 40px; height: 40px; background: rgba(255, 255, 255, .92);
}
.wish:hover { background: #fff; }
.card__quick {
  position: absolute; left: 10px; right: 10px; bottom: 10px;
  min-height: 38px; border-radius: var(--radius);
  background: rgba(255, 255, 255, .94); font-size: .85rem; font-weight: 600;
  transition: opacity var(--ease), transform var(--ease);
}
.card__body { display: flex; flex-direction: column; flex: 1; gap: 6px; padding: 14px; }
.card__tag { color: var(--muted); font-size: .7rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; }
.card__title { font-size: .98rem; letter-spacing: -.01em; }
.card__title button { text-align: left; font-weight: 600; }
.rating { display: flex; align-items: center; gap: 6px; font-size: .8rem; color: var(--muted); }
/* Stars: a grey row with a gold copy clipped to the rating percentage */
.stars { position: relative; display: inline-block; color: #D1D5DB; letter-spacing: 1px; white-space: nowrap; }
.stars::before { content: "★★★★★"; }
.stars::after {
  content: "★★★★★";
  position: absolute; top: 0; left: 0; width: var(--fill); overflow: hidden; color: #F59E0B;
}
.price { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; font-weight: 700; margin-top: auto; padding-top: 4px; }
.price s { color: var(--muted); font-weight: 400; font-size: .85rem; }
.card .btn { min-height: 42px; padding: 0 10px; font-size: .9rem; margin-top: 6px; }
.empty { text-align: center; padding: 64px 16px; }
.empty .btn { margin-top: 20px; }

/* ---------- Footer ---------- */
.footer { border-top: 1px solid var(--line); padding-block: 32px; font-size: .9rem; }

/* ---------- Overlays ---------- */
.backdrop {
  position: fixed; inset: 0; z-index: 30;
  background: rgba(17, 24, 39, .35);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  opacity: 0; visibility: hidden;
  transition: opacity var(--ease), visibility var(--ease);
}
.backdrop.is-open { opacity: 1; visibility: visible; }

.modal {
  position: fixed; z-index: 40;
  top: 50%; left: 50%;
  width: min(560px, calc(100% - 24px));
  max-height: calc(100vh - 24px);
  max-height: calc(100dvh - 24px);
  overflow-y: auto; overscroll-behavior: contain;
  background: var(--card); border-radius: var(--radius); box-shadow: var(--shadow-lg);
  opacity: 0; visibility: hidden;
  transform: translate(-50%, -46%) scale(.98);
  transition: opacity var(--ease), transform var(--ease), visibility var(--ease);
}
.modal--wide { width: min(940px, calc(100% - 24px)); }
.modal.is-open { opacity: 1; visibility: visible; transform: translate(-50%, -50%) scale(1); }
.modal__close {
  position: sticky; top: 10px; z-index: 2;
  float: right; margin: 10px 10px -54px 0;
  background: rgba(255, 255, 255, .94); box-shadow: var(--shadow);
}

/* Quick view */
.qv__media { aspect-ratio: 4 / 3; background: #eef0f3; }
.qv__media img { width: 100%; height: 100%; object-fit: cover; }
.qv__info { display: flex; flex-direction: column; gap: 12px; padding: 20px; }
.qv__info h2 { font-size: 1.6rem; }
.qv__info .price { font-size: 1.3rem; margin: 0; padding: 0; }
.options { border: 0; }
.options legend { font-size: .85rem; font-weight: 600; margin-bottom: 8px; }
.options__list { display: flex; flex-wrap: wrap; gap: 8px; }
.options .pill { min-width: 48px; }

/* Cart drawer */
.drawer {
  position: fixed; z-index: 40; top: 0; right: 0; bottom: 0;
  width: min(420px, 100%);
  display: flex; flex-direction: column;
  background: var(--card); box-shadow: var(--shadow-lg);
  transform: translateX(100%); visibility: hidden;
  transition: transform .3s ease, visibility .3s ease;
}
.drawer.is-open { transform: translateX(0); visibility: visible; }
.drawer__head { display: flex; justify-content: space-between; align-items: center; padding: 12px 12px 12px 20px; border-bottom: 1px solid var(--line); }
.drawer__head h2 { font-size: 1.2rem; }
.shipping { padding: 14px 20px; background: var(--bg); font-size: .88rem; }
.shipping progress {
  display: block; width: 100%; height: 6px; margin-top: 8px;
  -webkit-appearance: none; appearance: none;
  border: 0; border-radius: 3px; overflow: hidden; background: var(--line);
}
.shipping progress::-webkit-progress-bar { background: var(--line); }
.shipping progress::-webkit-progress-value { background: var(--accent); transition: width var(--ease); }
.shipping progress::-moz-progress-bar { background: var(--accent); }
.shipping.is-free progress::-webkit-progress-value { background: var(--success); }
.shipping.is-free progress::-moz-progress-bar { background: var(--success); }
.drawer__items { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 0 20px; }
.item { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 14px; padding: 16px 0; border-bottom: 1px solid var(--line); }
.item img { width: 76px; height: 76px; object-fit: cover; border-radius: var(--radius); background: #eef0f3; }
.item__top, .item__bottom { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.item__name { font-weight: 600; font-size: .92rem; }
.item__variant { color: var(--muted); font-size: .8rem; }
.item__bottom { margin-top: 10px; }
.qty { display: flex; align-items: center; border: 1px solid var(--line); border-radius: var(--radius); }
.qty button { width: 34px; height: 34px; font-size: 1.1rem; }
.qty span { min-width: 28px; text-align: center; font-size: .9rem; font-weight: 600; }
.remove { color: var(--muted); font-size: .8rem; text-decoration: underline; transition: color var(--ease); }
.remove:hover { color: var(--danger); }
.drawer__empty { text-align: center; padding: 56px 0; color: var(--muted); }
.drawer__foot { padding: 16px 20px calc(16px + env(safe-area-inset-bottom)); border-top: 1px solid var(--line); }
.row { display: flex; justify-content: space-between; gap: 16px; padding-block: 3px; }
.row--total { font-size: 1.1rem; font-weight: 700; margin-bottom: 10px; }

/* Checkout */
.checkout, .success { padding: 24px 20px; }
.checkout h2 { margin-bottom: 16px; }
.checkout h3 { font-size: 1rem; margin-bottom: 12px; }
.summary { background: var(--bg); border-radius: var(--radius); padding: 14px 16px; margin-bottom: 24px; font-size: .9rem; }
.summary ul { border-bottom: 1px solid var(--line); margin-bottom: 8px; padding-bottom: 6px; }
.summary .row--total { margin: 6px 0 0; }
.fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px 12px; margin-bottom: 12px; }
.field { display: flex; flex-direction: column; gap: 5px; font-size: .84rem; font-weight: 600; }
.field input {
  width: 100%; height: 44px; padding: 0 12px; font-size: 16px; font-weight: 400;
  border: 1px solid var(--line); border-radius: var(--radius); background: var(--card);
  transition: border-color var(--ease), box-shadow var(--ease);
}
.field input:focus { outline: 0; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.field input[aria-invalid="true"] { border-color: var(--danger); }
.field small { min-height: 18px; color: var(--danger); font-weight: 400; font-size: .78rem; }
.success { text-align: center; padding-block: 48px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
.success__mark {
  width: 72px; height: 72px; border-radius: 50%;
  display: grid; place-items: center;
  background: #D1FAE5; color: var(--success); font-size: 2rem;
}

/* Toast */
.toast {
  position: fixed; z-index: 50; left: 50%; top: 12px;
  width: max-content; max-width: calc(100% - 32px);
  padding: 11px 18px; border-radius: var(--radius);
  background: var(--text); color: #fff; font-size: .88rem;
  opacity: 0; pointer-events: none; transform: translate(-50%, -12px);
  transition: opacity var(--ease), transform var(--ease);
}
.toast.is-visible { opacity: 1; transform: translate(-50%, 0); }

/* ---------- Large phones: two product columns ---------- */
@media (min-width: 360px) {
  .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* ---------- Tablet ---------- */
@media (min-width: 720px) {
  .container { padding-inline: 28px; }
  .header__inner { flex-wrap: nowrap; }
  .search { order: 0; flex-basis: auto; flex: 1; max-width: 440px; }
  .hero { grid-template-columns: 1fr 1.1fr; gap: 40px; padding-top: 48px; }
  .hero__media { aspect-ratio: 1; }
  .shop { scroll-margin-top: 66px; }
  .toolbar { flex-direction: row; justify-content: space-between; align-items: center; }
  .pills { min-width: 0; }
  .sort { flex: none; }
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
  .qv { display: grid; grid-template-columns: 1fr 1fr; }
  .qv__media { aspect-ratio: auto; min-height: 520px; position: relative; }
  .qv__media img { position: absolute; inset: 0; }
  .qv__info { padding: 56px 32px 32px; }
  .checkout { padding: 32px; }
  .fields { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .field--full { grid-column: 1 / -1; }
}

/* ---------- Desktop ---------- */
@media (min-width: 1024px) {
  .hero__media { aspect-ratio: 5 / 4; }
  .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; }
}

/* On devices with a mouse, reveal Quick View on hover or keyboard focus only */
@media (hover: hover) and (min-width: 720px) {
  .card__quick { opacity: 0; transform: translateY(8px); }
  .card:hover .card__quick, .card__quick:focus-visible { opacity: 1; transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: .01ms !important; }
}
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
