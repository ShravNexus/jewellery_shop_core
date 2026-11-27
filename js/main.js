/* ==========================================================
   LUMIÈRA — Layout, wishlist, search, page renderers, GSAP
   ========================================================== */
(() => {
  'use strict';

  const body = document.body;
  const PAGE = body.dataset.page || 'home';
  const FILE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isMobile = () => window.matchMedia('(max-width: 991.98px)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const WA_NUMBER = '919999999999';

  /* ---------------- Logo ---------------- */
  const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 64 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M32 6c-5 6-5 14 0 22 5-8 5-16 0-22z"/><path d="M31 27c-7-2-12-8-13-15 7 1 12 6 13 15z"/><path d="M33 27c7-2 12-8 13-15-7 1-12 6-13 15z"/><path d="M30 29c-8 1-15-2-19-7 6-1 13 1 19 7z"/><path d="M34 29c8 1 15-2 19-7-6-1-13 1-19 7z"/></g></svg>`;
  const logo = (cls = '') => `<a href="index.html" class="brand ${cls}" aria-label="Lumièra home">${LOGO_SVG}<span class="brand-name">LUMIÈRA</span><span class="brand-sub">MORE THAN JEWELRY</span></a>`;

  /* ---------------- Nav ---------------- */
  const NAV = [
    { t: 'Home', h: 'index.html', i: 'bi-house' },
    { t: 'Necklaces', h: 'necklaces.html', i: 'bi-gem' },
    { t: 'Rings', h: 'rings.html', i: 'bi-circle' },
    { t: 'Earrings', h: 'earrings.html', i: 'bi-stars' },
    { t: 'Bracelets', h: 'bracelets.html', i: 'bi-infinity' },
    { t: 'Watches', h: 'watches.html', i: 'bi-smartwatch' },
    { t: 'Collections', h: 'collections.html', i: 'bi-collection' },
    { t: 'Gifts', h: 'gifts.html', i: 'bi-gift' },
    { t: 'Offers', h: 'offers.html', i: 'bi-percent' }
  ];
  const isActive = h => { const p = h.split(/[?#]/)[0]; return p === FILE || (FILE === '' && p === 'index.html'); };

  /* ---------------- Mega menu ---------------- */
  const COLLS = [['Signature', 'signature', 9808463], ['Wedding & Bridal', 'wedding', 7093179], ['The Pearl Edit', 'pearls', 9421389], ['Pendants', 'pendants', 6153885], ["Men's Jewellery", 'mens', 16274920]];
  function megaFor(n) {
    const key = n.h.replace('.html', '');
    const meta = CATEGORY_META[key];
    if (meta) {
      const feat = PRODUCTS.filter(p => p.cat === key).sort((a, b) => b.reviews - a.reviews).slice(0, 2);
      return `<div class="mega"><div class="container-xl mega-grid">
        <div class="mg-col"><h6>Shop By</h6>
          <a href="${n.h}">All ${meta.title}</a><a href="${n.h}?filter=new">New In</a><a href="${n.h}?filter=best">Bestsellers</a><a href="${n.h}?filter=offer">On Offer</a><a href="${n.h}?filter=gift">Giftable</a><a href="${n.h}?filter=under30">Under ₹30,000</a></div>
        <div class="mg-col"><h6>Collections</h6>${COLLS.map(([t, id]) => `<a href="collections.html#${id}">${t}</a>`).join('')}</div>
        <div class="mg-feat"><h6>Most Loved</h6><div class="mg-prods">${feat.map(p => `<a href="product.html?id=${p.id}" class="mg-prod"><span class="mgp-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></span><b>${p.name}</b><small>${formatPrice(p.price)}</small></a>`).join('')}</div></div>
        <a href="${n.h}" class="mg-promo"><img src="${meta.banner}" alt="${meta.title}" loading="lazy"><div><span>${meta.tagline}</span><h4>${meta.title}</h4><em>Explore <i class="bi bi-arrow-right"></i></em></div></a>
      </div></div>`;
    }
    if (key === 'collections') return `<div class="mega"><div class="container-xl mega-tiles">${COLLS.map(([t, id, img]) => `<a href="collections.html#${id}" class="mg-tile"><img src="assets/img/${img}.jpg" alt="${t}" loading="lazy"><span>${t}<i class="bi bi-arrow-right"></i></span></a>`).join('')}</div></div>`;
    if (key === 'gifts') return `<div class="mega"><div class="container-xl mega-gifts">
        <div class="mg-col"><h6>Gifts by Budget</h6><a href="gifts.html#giftGridWrap">Under ₹20,000</a><a href="gifts.html#giftGridWrap">₹20,000 – ₹50,000</a><a href="gifts.html#giftGridWrap">Above ₹50,000</a><h6 class="mt-3">Services</h6><a href="gifts.html">Gift Cards</a><a href="gifts.html">Personal Engraving</a></div>
        ${[['For Her', 6467618, 'gifts.html#giftGridWrap'], ['Anniversary', 2894864, 'collections.html#wedding'], ['Wedding', 916344, 'collections.html#wedding'], ['For Him', 31401951, 'collections.html#mens']].map(([t, img, h]) => `<a href="${h}" class="mg-tile"><img src="assets/img/${img}.jpg" alt="${t}" loading="lazy"><span>${t}<i class="bi bi-arrow-right"></i></span></a>`).join('')}
      </div></div>`;
    return '';
  }
  function navItem(n) {
    if (n.h === 'offers.html') return `<li class="nav-item"><a href="${n.h}" class="nav-link nav-offer ${isActive(n.h) ? 'active' : ''}"><i class="bi bi-lightning-charge-fill"></i>Offers<span>20%</span></a></li>`;
    const mega = megaFor(n);
    return `<li class="nav-item ${mega ? 'has-mega' : ''}"><a href="${n.h}" class="nav-link ${isActive(n.h) ? 'active' : ''}">${n.t}${mega ? '<i class="bi bi-chevron-down"></i>' : ''}</a>${mega}</li>`;
  }

  /* ---------------- Wishlist (likes) ---------------- */
  const WL_KEY = 'lumiera_wishlist';
  const Wishlist = {
    get: () => { try { return JSON.parse(localStorage.getItem(WL_KEY)) || []; } catch { return []; } },
    has(id) { return this.get().includes(id); },
    toggle(id) {
      const list = this.get(); const i = list.indexOf(id);
      i > -1 ? list.splice(i, 1) : list.push(id);
      localStorage.setItem(WL_KEY, JSON.stringify(list));
      updateWishCount(); return i === -1;
    }
  };
  const updateWishCount = () => {
    const n = Wishlist.get().length;
    $$('.wish-count').forEach(el => { el.textContent = n; el.classList.toggle('d-none', n === 0); });
  };

  /* ---------------- Header ---------------- */
  function renderHeader() {
    const title = body.dataset.title || '';
    const isHome = PAGE === 'home';
    const html = `
    <div class="topbar">
      <div class="container-xl tb-grid">
        <div class="tb-left">
          <a href="tel:+919999999999"><i class="bi bi-telephone"></i> +91 99999 99999</a>
          <span class="tb-dot"></span>
          <a href="contact.html#stores"><i class="bi bi-geo-alt"></i> Find a Boutique</a>
        </div>
        <div class="tb-center">
          <div class="tb-ticker" id="tbTicker">
            <span class="active"><i class="bi bi-stars"></i> Up to 20% off on making charges — <a href="offers.html">Explore Offers</a></span>
            <span><i class="bi bi-patch-check"></i> BIS Hallmarked &amp; IGI Certified Jewellery</span>
            <span><i class="bi bi-arrow-repeat"></i> Lifetime Exchange at 100% Gold Value</span>
            <span><i class="bi bi-gift"></i> Complimentary Gift Wrapping &amp; Engraving</span>
          </div>
        </div>
        <div class="tb-right">
          <span class="gold-rate"><i class="bi bi-coin"></i> 22K Gold <b>₹7,250/g</b></span>
          <span class="tb-social">${socials()}</span>
        </div>
      </div>
    </div>
    <header class="site-header" id="siteHeader">
      <div class="hm-wrap">
        <div class="container-xl hm-row">
          <form class="header-search" role="search" autocomplete="off" onsubmit="return false">
            <i class="bi bi-search hs-ic"></i>
            <input type="search" id="desktopSearch" placeholder="Search rings, necklaces, earrings..." aria-label="Search">
            <kbd>/</kbd>
            <div class="search-drop" id="searchDrop"></div>
          </form>
          <div class="hm-center">${logo()}</div>
          <div class="header-icons">
            <a href="contact.html#stores" class="h-icon" title="Boutiques"><i class="bi bi-geo-alt"></i><span>Stores</span></a>
            <a href="wishlist.html" class="h-icon" title="Wishlist"><i class="bi bi-heart"></i><span>Wishlist</span><b class="wish-count d-none">0</b></a>
            <a href="contact.html#enquiry" class="btn-appt"><i class="bi bi-calendar-heart"></i> Book Appointment</a>
          </div>
        </div>
      </div>
      <nav class="main-nav" aria-label="Main">
        <div class="container-xl nav-inner">
          <a href="index.html" class="nav-logo" aria-label="Lumièra home">${LOGO_SVG}<span>LUMIÈRA</span></a>
          <ul class="nav-list">
            ${NAV.map(n => navItem(n)).join('')}
          </ul>
          <div class="nav-icons">
            <button type="button" class="ni-btn" id="navSearchBtn" aria-label="Search"><i class="bi bi-search"></i></button>
            <a href="wishlist.html" class="ni-btn" aria-label="Wishlist"><i class="bi bi-heart"></i><b class="wish-count d-none">0</b></a>
            <a href="contact.html#enquiry" class="ni-btn" aria-label="Book appointment"><i class="bi bi-calendar-heart"></i></a>
          </div>
        </div>
      </nav>
    </header>

    <!-- Mobile app bar -->
    <header class="app-bar ${isHome ? 'is-home' : 'is-inner'}" id="appBar">
      ${isHome ? `<div class="ab-announce"><div class="aba-track"><span><i class="bi bi-stars"></i> Up to 20% off making charges</span><span><i class="bi bi-patch-check"></i> BIS Hallmarked &amp; Certified</span><span><i class="bi bi-arrow-repeat"></i> Lifetime Exchange</span><span><i class="bi bi-gift"></i> Free Gift Wrapping</span><span><i class="bi bi-stars"></i> Up to 20% off making charges</span><span><i class="bi bi-patch-check"></i> BIS Hallmarked &amp; Certified</span><span><i class="bi bi-arrow-repeat"></i> Lifetime Exchange</span><span><i class="bi bi-gift"></i> Free Gift Wrapping</span></div></div>` : ''}
      <div class="ab-row">
        ${isHome
          ? `<button class="ab-btn ab-menu" data-bs-toggle="offcanvas" data-bs-target="#drawer" aria-label="Menu"><i class="bi bi-text-left"></i></button>
             <div class="ab-brand">${logo('brand-sm')}</div>`
          : `<button class="ab-btn ab-back" id="backBtn" aria-label="Back"><i class="bi bi-arrow-left"></i></button>
             <div class="ab-titles"><div class="ab-title">${title}</div><div class="ab-sub">${body.dataset.sub || 'Lumièra · Fine Jewellery'}</div></div>`}
        <div class="ab-actions">
          ${isHome ? '' : '<button class="ab-btn" data-open-search aria-label="Search"><i class="bi bi-search"></i></button>'}
          <a class="ab-btn" href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a>
          <a class="ab-btn" href="wishlist.html" aria-label="Wishlist"><i class="bi bi-heart"></i><b class="wish-count d-none">0</b></a>
        </div>
      </div>
      ${isHome ? `<button class="ab-search" data-open-search type="button"><i class="bi bi-search"></i><span class="abs-ph">Search for <b id="phWord">Solitaire Rings</b></span><span class="abs-div"></span><i class="bi bi-sliders2"></i></button>
      <div class="ab-quick">${[['Necklaces', 'necklaces.html', 'bi-gem'], ['Rings', 'rings.html', 'bi-circle'], ['Earrings', 'earrings.html', 'bi-stars'], ['Bracelets', 'bracelets.html', 'bi-infinity'], ['Watches', 'watches.html', 'bi-smartwatch'], ['Wedding', 'collections.html#wedding', 'bi-heart'], ['Gifts', 'gifts.html', 'bi-gift'], ['Offers', 'offers.html', 'bi-percent']].map(([t, h, i]) => `<a href="${h}"><i class="bi ${i}"></i>${t}</a>`).join('')}</div>` : ''}
    </header>

    <!-- Mobile search sheet -->
    <div class="search-sheet" id="searchSheet" aria-hidden="true">
      <div class="ss-head">
        <button class="ab-btn" id="closeSearch" aria-label="Close"><i class="bi bi-arrow-left"></i></button>
        <div class="ss-input"><i class="bi bi-search"></i><input type="search" id="mobileSearch" placeholder="Search jewellery..."></div>
      </div>
      <div class="ss-body">
        <div class="ss-suggest" id="ssSuggest">
          <h6>Popular searches</h6>
          <div class="chip-row">${['Solitaire', 'Pearl', 'Hoops', 'Bangle', 'Watch', 'Pendant', 'Wedding'].map(s => `<button class="chip" data-q="${s}">${s}</button>`).join('')}</div>
          <h6 class="mt-4">Shop by category</h6>
          <div class="ss-cats">${CATEGORIES.slice(0, 8).map(c => `<a href="${c.link}"><img src="${c.img}" alt="${c.name}" loading="lazy"><span>${c.name}</span></a>`).join('')}</div>
        </div>
        <div id="ssResults"></div>
      </div>
    </div>

    <!-- Drawer -->
    <div class="offcanvas offcanvas-start drawer" tabindex="-1" id="drawer" aria-label="Menu">
      <div class="drawer-head">
        ${logo('brand-light')}
        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        <p class="drawer-greet">A Brighter You, Every Day <i class="bi bi-stars"></i></p>
      </div>
      <div class="offcanvas-body">
        <div class="drawer-label">Shop</div>
        ${NAV.map(n => `<a href="${n.h}" class="drawer-link ${isActive(n.h) ? 'active' : ''}"><i class="bi ${n.i}"></i>${n.t}<i class="bi bi-chevron-right ms-auto"></i></a>`).join('')}
        <div class="drawer-label">Lumièra</div>
        <a href="wishlist.html" class="drawer-link"><i class="bi bi-heart"></i>My Wishlist<b class="wish-count d-none ms-auto">0</b></a>
        <a href="about.html" class="drawer-link ${isActive('about.html') ? 'active' : ''}"><i class="bi bi-flower1"></i>Our Story</a>
        <a href="contact.html" class="drawer-link ${isActive('contact.html') ? 'active' : ''}"><i class="bi bi-geo-alt"></i>Stores & Contact</a>
        <a href="faq.html" class="drawer-link ${isActive('faq.html') ? 'active' : ''}"><i class="bi bi-question-circle"></i>FAQs</a>
        <div class="drawer-social">${socials()}</div>
      </div>
    </div>

    <!-- Categories bottom sheet -->
    <div class="offcanvas offcanvas-bottom cat-sheet" tabindex="-1" id="catSheet" aria-label="Categories">
      <div class="sheet-handle"></div>
      <div class="offcanvas-header"><h5 class="offcanvas-title">Shop by Category</h5><button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button></div>
      <div class="offcanvas-body">
        <div class="sheet-cats">
          ${[...CATEGORIES, { name: 'Watches', img: 'assets/img/5058216.jpg', link: 'watches.html' }, { name: 'Collections', img: 'assets/img/9808463.jpg', link: 'collections.html' }, { name: 'Offers', img: 'assets/img/749344.jpg', link: 'offers.html' }, { name: 'Wishlist', img: 'assets/img/1927266.jpg', link: 'wishlist.html' }]
            .map(c => `<a href="${c.link}"><span class="sc-img"><img src="${c.img}" alt="${c.name}" loading="lazy"></span><span>${c.name}</span></a>`).join('')}
        </div>
      </div>
    </div>`;
    body.insertAdjacentHTML('afterbegin', html);

    const tabs = [
      { t: 'Home', i: 'bi-house', ia: 'bi-house-fill', h: 'index.html' },
      { t: 'Shop', i: 'bi-grid', ia: 'bi-grid-fill', sheet: true },
      { t: 'Offers', i: 'bi-tag', ia: 'bi-tag-fill', h: 'offers.html' },
      { t: 'Wishlist', i: 'bi-heart', ia: 'bi-heart-fill', h: 'wishlist.html', badge: true },
      { t: 'Menu', i: 'bi-person', ia: 'bi-person-fill', drawer: true }
    ];
    const shopPages = ['necklaces.html', 'rings.html', 'earrings.html', 'bracelets.html', 'watches.html', 'collections.html', 'gifts.html', 'product.html'];
    body.insertAdjacentHTML('beforeend', `
      <nav class="bottom-nav" id="bottomNav" aria-label="App navigation">
        ${tabs.map(t => {
          const act = (t.h && isActive(t.h)) || (t.sheet && shopPages.includes(FILE));
          const attrs = t.sheet ? 'data-bs-toggle="offcanvas" data-bs-target="#catSheet" role="button"' : t.drawer ? 'data-bs-toggle="offcanvas" data-bs-target="#drawer" role="button"' : '';
          return `<a ${t.h ? `href="${t.h}"` : 'href="#"'} ${attrs} class="bn-item ${act ? 'active' : ''}"><span class="bn-ic"><i class="bi ${act ? t.ia : t.i}"></i>${t.badge ? '<b class="wish-count d-none">0</b>' : ''}</span><span>${t.t}</span></a>`;
        }).join('')}
      </nav>
      <div class="toast-lite" id="toastLite"></div>
      <button class="to-top" id="toTop" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`);
  }

  function socials() {
    return `<a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a><a href="#" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a><a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" aria-label="TikTok"><i class="bi bi-tiktok"></i></a>`;
  }

  /* ---------------- Footer ---------------- */
  function renderFooter() {
    const col = (title, icon, links) => `
      <div class="f-col">
        <button class="f-title" type="button" aria-expanded="false"><span><i class="bi ${icon}"></i>${title}</span><i class="bi bi-plus-lg f-tg"></i></button>
        <ul class="f-links">${links.map(([t, h, tag]) => `<li><a href="${h}"><i class="bi bi-arrow-right-short"></i>${t}${tag ? `<em>${tag}</em>` : ''}</a></li>`).join('')}</ul>
      </div>`;
    const word = 'LUMIÈRA'.split('').map(c => `<span>${c}</span>`).join('');
    body.insertAdjacentHTML('beforeend', `
    <footer class="site-footer" id="siteFooter">
      <div class="container-xl">
        <!-- Newsletter card -->
        <div class="nl-card" data-anim="zoom">
          <div class="nl-media"><img src="assets/img/6153885.jpg" alt="Woman wearing a delicate gold necklace" loading="lazy"><span class="nl-seal">Shine<br>Together <i class="bi bi-heart-fill"></i></span></div>
          <div class="nl-body">
            <span class="eyebrow">The Lumièra Circle</span>
            <h3>Join the Lumièra Family</h3>
            <p>Be the first to know about new collections, exclusive offers and style inspiration — delivered with love, never spam.</p>
            <form class="nl-form" onsubmit="event.preventDefault(); window.LUM.toast('<i class=&quot;bi bi-envelope-heart-fill&quot;></i> Welcome to the Lumièra family!'); this.reset();">
              <i class="bi bi-envelope"></i>
              <input type="email" required placeholder="Enter your email address" aria-label="Email address">
              <button type="submit">Subscribe <i class="bi bi-arrow-right"></i></button>
            </form>
            <ul class="nl-perks">
              <li><i class="bi bi-stars"></i>Early access to launches</li>
              <li><i class="bi bi-tag"></i>Member-only offers</li>
              <li><i class="bi bi-gift"></i>Birthday surprise</li>
            </ul>
          </div>
        </div>

        <!-- Main footer -->
        <div class="f-grid">
          <div class="f-brand">
            ${logo('brand-light')}
            <p class="f-about">Fine jewellery handcrafted in Jaipur since 1998 — designed to celebrate every moment of your story.</p>
            <ul class="f-contact">
              <li><i class="bi bi-telephone"></i><a href="tel:+919999999999">+91 99999 99999</a></li>
              <li><i class="bi bi-envelope"></i><a href="mailto:hello@lumiera.example">hello@lumiera.example</a></li>
              <li><i class="bi bi-clock"></i><span>Open daily · 11:00 AM – 9:00 PM</span></li>
            </ul>
            <div class="f-social">${socials()}</div>
          </div>
          ${col('Shop', 'bi-gem', [['Necklaces', 'necklaces.html'], ['Rings', 'rings.html'], ['Earrings', 'earrings.html'], ['Bracelets', 'bracelets.html'], ['Watches', 'watches.html'], ['Offers', 'offers.html', '20% off']])}
          ${col('Collections', 'bi-collection', [['Signature', 'collections.html#signature'], ['Wedding & Bridal', 'collections.html#wedding'], ['The Pearl Edit', 'collections.html#pearls'], ['Pendants', 'collections.html#pendants'], ["Men's Jewellery", 'collections.html#mens'], ['Gift Guide', 'gifts.html']])}
          ${col('Help', 'bi-life-preserver', [['Book an Appointment', 'contact.html#enquiry'], ['Boutique Locations', 'contact.html#stores'], ['Size Guide', 'faq.html#size'], ['Exchange Policy', 'faq.html#exchange'], ['Jewellery Care', 'faq.html#care'], ['FAQs', 'faq.html']])}
          <div class="f-visit">
            <h6><i class="bi bi-geo-alt"></i>Visit Our Flagship</h6>
            <a href="contact.html#stores" class="fv-card">
              <img src="assets/img/20858959.jpg" alt="Lumièra flagship boutique" loading="lazy">
              <div><b>Mumbai — Bandra</b><span>24 Hill Road, Bandra West</span><em>Get directions <i class="bi bi-arrow-up-right"></i></em></div>
            </a>
            <div class="f-badges">
              <span><i class="bi bi-shield-check"></i>BIS Hallmarked</span>
              <span><i class="bi bi-award"></i>IGI Certified</span>
              <span><i class="bi bi-gem"></i>Conflict-Free</span>
              <span><i class="bi bi-arrow-repeat"></i>Lifetime Exchange</span>
            </div>
          </div>
        </div>

        <!-- Giant wordmark -->
        <div class="f-word" aria-hidden="true">${word}</div>
      </div>

      <div class="f-bottom">
        <div class="container-xl fb-inner">
          <span>© ${new Date().getFullYear()} Lumièra Jewels. All rights reserved.</span>
          <nav class="fb-links" aria-label="Legal"><a href="faq.html">Privacy Policy</a><a href="faq.html">Terms of Use</a><a href="faq.html#exchange">Exchange Policy</a><a href="contact.html">Contact</a></nav>
          <button class="fb-top" type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})">Back to top <i class="bi bi-arrow-up"></i></button>
        </div>
      </div>
    </footer>`);

    $$('.f-title').forEach(b => b.addEventListener('click', () => {
      if (!isMobile()) return;
      const open = b.parentElement.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    }));
  }

  /* ---------------- Product card ---------------- */
  const off = p => p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  function card(p, extra = '') {
    const liked = Wishlist.has(p.id);
    const badge = p.old ? `<span class="p-badge sale">-${off(p)}%</span>` : p.tags.includes('new') ? '<span class="p-badge">New</span>' : p.tags.includes('best') ? '<span class="p-badge dark">Bestseller</span>' : '';
    return `
    <div class="p-card ${extra}" data-anim-card>
      <a href="product.html?id=${p.id}" class="p-img">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
        ${badge}
      </a>
      <button class="like-btn ${liked ? 'liked' : ''}" data-like="${p.id}" aria-label="Add ${p.name} to wishlist"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i></button>
      <a href="product.html?id=${p.id}" class="p-info">
        <h3 class="p-name">${p.name}</h3>
        <div class="p-price">${formatPrice(p.price)}${p.old ? `<del>${formatPrice(p.old)}</del>` : ''}</div>
        <div class="p-rate"><i class="bi bi-star-fill"></i> ${p.rating.toFixed(1)} <span>(${p.reviews})</span></div>
      </a>
    </div>`;
  }

  // Like-button delegation
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-like]');
    if (!btn) return;
    e.preventDefault();
    const id = btn.dataset.like;
    const added = Wishlist.toggle(id);
    $$(`[data-like="${id}"]`).forEach(b => {
      b.classList.toggle('liked', added);
      const ic = b.querySelector('i'); if (ic) ic.className = `bi ${added ? 'bi-heart-fill' : 'bi-heart'}`;
      const lbl = b.querySelector('.lbl'); if (lbl) lbl.textContent = added ? 'Liked' : 'Add to Wishlist';
    });
    if (window.gsap) gsap.fromTo(btn, { scale: .7 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
    if (navigator.vibrate && isMobile()) navigator.vibrate(12);
    toast(added ? '<i class="bi bi-heart-fill"></i> Added to your wishlist' : 'Removed from wishlist');
    if (PAGE === 'wishlist' && !added) renderWishlist();
  });

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $('#toastLite'); if (!t) return;
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------------- Search ---------------- */
  function searchProducts(q) {
    q = q.trim().toLowerCase(); if (!q) return [];
    return PRODUCTS.filter(p => (p.name + ' ' + p.cat + ' ' + p.tags.join(' ') + ' ' + p.metal + ' ' + p.stone).toLowerCase().includes(q)).slice(0, 8);
  }
  const resultList = (list, q) => list.length
    ? list.map(p => `<a class="sr-item" href="product.html?id=${p.id}"><img src="${p.img}" alt=""><div><b>${p.name}</b><small>${CATEGORY_META[p.cat]?.title || p.cat} · ${formatPrice(p.price)}</small></div><i class="bi bi-arrow-up-right"></i></a>`).join('')
    : `<div class="sr-empty"><i class="bi bi-search"></i>No results for “${q}”</div>`;

  function initSearch() {
    const ds = $('#desktopSearch'), drop = $('#searchDrop');
    ds?.addEventListener('input', () => {
      const q = ds.value; drop.innerHTML = q.trim() ? resultList(searchProducts(q), q) : '';
      drop.classList.toggle('show', !!q.trim());
    });
    document.addEventListener('click', e => { if (!e.target.closest('.header-search')) drop?.classList.remove('show'); });

    const sheet = $('#searchSheet'), ms = $('#mobileSearch'), res = $('#ssResults'), sug = $('#ssSuggest');
    const run = () => { const q = ms.value; res.innerHTML = q.trim() ? resultList(searchProducts(q), q) : ''; sug.style.display = q.trim() ? 'none' : ''; };
    $$('[data-open-search]').forEach(b => b.addEventListener('click', () => { sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); setTimeout(() => ms.focus(), 250); }));
    $('#closeSearch')?.addEventListener('click', () => { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); });
    ms?.addEventListener('input', run);
    $$('.chip[data-q]', sheet).forEach(c => c.addEventListener('click', () => { ms.value = c.dataset.q; run(); }));
  }

  /* ---------------- Header behaviour ---------------- */
  function initHeader() {
    const header = $('#siteHeader'), appBar = $('#appBar'), toTop = $('#toTop'), bn = $('#bottomNav');
    // keep the desktop header's flow height fixed so the floating nav never makes the page jump
    const lockHeader = () => { if (isMobile()) { header.style.height = ''; return; } if (!header.classList.contains('scrolled')) { header.style.height = ''; header.style.height = header.offsetHeight + 'px'; } };
    const setAppH = () => { if (!appBar.classList.contains('compact')) document.documentElement.style.setProperty('--app-h', appBar.offsetHeight + 'px'); };
    lockHeader(); setAppH();
    window.addEventListener('resize', () => { lockHeader(); setAppH(); });
    document.fonts?.ready.then(() => { lockHeader(); setAppH(); });

    // rotating announcement (desktop)
    const tick = $$('#tbTicker span'); let ti = 0;
    if (tick.length > 1) setInterval(() => { tick[ti].classList.remove('active'); ti = (ti + 1) % tick.length; tick[ti].classList.add('active'); }, 3800);

    // rotating search placeholder (mobile home)
    const ph = $('#phWord');
    if (ph) {
      const words = ['Solitaire Rings', 'Pearl Necklaces', 'Gold Hoops', 'Bridal Sets', 'Diamond Studs', 'Luxury Watches'];
      let wi = 0;
      setInterval(() => {
        wi = (wi + 1) % words.length;
        if (window.gsap) gsap.timeline().to(ph, { y: -12, opacity: 0, duration: .25 }).add(() => ph.textContent = words[wi]).fromTo(ph, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .3 });
        else ph.textContent = words[wi];
      }, 2600);
    }

    // desktop nav search button -> scroll up & focus search
    $('#navSearchBtn')?.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => $('#desktopSearch')?.focus(), 450); });
    document.addEventListener('keydown', e => { if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName) && !isMobile()) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(() => $('#desktopSearch')?.focus(), 300); } });

    let last = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const thr = header.offsetHeight + 40;
      if (!isMobile()) header.classList.toggle('scrolled', y > thr);
      appBar.classList.toggle('scrolled', y > 10);
      if (appBar.classList.contains('is-home')) appBar.classList.toggle('compact', y > 140);
      toTop.classList.toggle('show', y > 700);
      if (isMobile() && bn) bn.classList.toggle('hide', y > last && y > 300);
      last = y;
    }, { passive: true });
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $('#backBtn')?.addEventListener('click', () => {
      if (document.referrer && document.referrer.startsWith(location.origin) && history.length > 1) history.back();
      else location.href = 'index.html';
    });
    $$('.bn-item[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));
  }

  /* ---------------- Page renderers ---------------- */
  function renderHome() {
    const cats = $('#homeCats');
    if (cats) cats.innerHTML = CATEGORIES.map(c => `<a href="${c.link}" class="cat-item" data-anim-cat><span class="cat-circle"><img src="${c.img}" alt="${c.name}" loading="lazy"></span><span class="cat-name">${c.name}</span></a>`).join('');
    const na = $('#newArrivals'); if (na) na.innerHTML = PRODUCTS.filter(p => p.tags.includes('new')).slice(0, 5).map(p => card(p)).join('');
    const bs = $('#bestSellers'); if (bs) bs.innerHTML = PRODUCTS.filter(p => p.tags.includes('best')).slice(0, 5).map(p => card(p)).join('');
    renderTestimonials();

    // Trending tabs
    const tr = $('#trendRow');
    if (tr) {
      const draw = (cat, animate) => {
        tr.innerHTML = PRODUCTS.filter(p => p.cat === cat).sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 5).map(p => card(p)).join('');
        const more = $('#trendMore'); if (more) { more.href = `${cat}.html`; more.querySelector('span').textContent = `View all ${CATEGORY_META[cat].title}`; }
        if (animate && window.gsap) gsap.fromTo($$('.p-card', tr), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .07, duration: .6, ease: 'power3.out' });
        tr.scrollTo?.({ left: 0 });
      };
      $$('#trendTabs button').forEach(b => b.addEventListener('click', () => {
        $$('#trendTabs button').forEach(x => x.classList.toggle('active', x === b));
        draw(b.dataset.cat, true);
      }));
      draw('necklaces', false);
    }

    // Shop the look
    const look = $('#lookList');
    if (look) {
      const items = ['royal-kundan-necklace', 'emerald-studs', 'engraved-gold-bangle'].map(getProduct);
      look.innerHTML = items.map((p, i) => `
        <div class="look-item" data-look="${i}">
          <span class="li-num">0${i + 1}</span>
          <a href="product.html?id=${p.id}" class="li-img"><img src="${p.img}" alt="${p.name}" loading="lazy"></a>
          <a href="product.html?id=${p.id}" class="li-txt"><small>${CATEGORY_META[p.cat].title}</small><b>${p.name}</b><span>${formatPrice(p.price)}</span></a>
          <button class="like-btn static ${Wishlist.has(p.id) ? 'liked' : ''}" data-like="${p.id}" aria-label="Like ${p.name}"><i class="bi ${Wishlist.has(p.id) ? 'bi-heart-fill' : 'bi-heart'}"></i></button>
        </div>`).join('');
      $('#lookTotal').textContent = formatPrice(items.reduce((s, p) => s + p.price, 0));
      const msg = encodeURIComponent(`Hello Lumièra, I love "The Emerald Edit" look (${items.map(p => p.name).join(', ')}). Please share details.`);
      $('#lookEnquire').href = `https://wa.me/${WA_NUMBER}?text=${msg}`;
      $$('.hotspot').forEach(h => {
        const p = items[+h.dataset.look];
        h.insertAdjacentHTML('beforeend', `<a class="hs-card" href="product.html?id=${p.id}"><img src="${p.img}" alt=""><span><b>${p.name}</b><small>${formatPrice(p.price)}</small></span><i class="bi bi-chevron-right"></i></a>`);
        const hl = on => $(`.look-item[data-look="${h.dataset.look}"]`)?.classList.toggle('hl', on);
        h.addEventListener('mouseenter', () => hl(true)); h.addEventListener('mouseleave', () => hl(false));
        h.addEventListener('click', e => { if (e.target.closest('.hs-card')) return; const open = h.classList.contains('open'); $$('.hotspot').forEach(x => x.classList.remove('open')); h.classList.toggle('open', !open); hl(!open); });
      });
    }
  }

  function renderTestimonials() {
    const t = $('#testimonials'); if (!t) return;
    t.innerHTML = TESTIMONIALS.map(r => `
      <div class="t-card" data-anim-card>
        <img src="${r.img}" alt="${r.name}" loading="lazy">
        <div>
          <div class="stars">${'<i class="bi bi-star-fill"></i>'.repeat(5)}</div>
          <p>“${r.text}”</p>
          <div class="t-meta"><b>${r.name}</b><span><i class="bi bi-patch-check-fill"></i> Verified Buyer</span></div>
        </div>
      </div>`).join('');
  }

  function renderCategory() {
    const key = body.dataset.cat, meta = CATEGORY_META[key];
    const grid = $('#productGrid'), count = $('#resultCount');
    const all = PRODUCTS.filter(p => p.cat === key);
    let filter = 'all', sort = 'featured', drawn = false;
    const draw = () => {
      let list = all.filter(p => filter === 'all' ? true : filter === 'under30' ? p.price < 30000 : p.tags.includes(filter));
      if (sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
      if (sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
      if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
      grid.innerHTML = list.length ? list.map(p => card(p)).join('') : `<div class="empty-state"><i class="bi bi-gem"></i><h4>No pieces match this filter</h4><p>Try another filter to discover more.</p></div>`;
      count.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'}`;
      const abs = $('.ab-sub'); if (abs) abs.textContent = `${list.length} ${list.length === 1 ? 'piece' : 'pieces'} · Lumièra`;
      if (window.gsap && drawn) gsap.fromTo($$('.p-card', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .6, ease: 'power3.out' });
    };
    $$('#filterChips .chip').forEach(c => c.addEventListener('click', () => {
      $$('#filterChips .chip').forEach(x => x.classList.remove('active')); c.classList.add('active');
      filter = c.dataset.filter; draw();
    }));
    const sortSel = $('#sortSelect');
    sortSel?.addEventListener('change', () => { sort = sortSel.value; syncSortSheet(); draw(); });
    $$('#sortSheet [data-sort]').forEach(b => b.addEventListener('click', () => {
      sort = b.dataset.sort; sortSel.value = sort; syncSortSheet(); draw();
      bootstrap.Offcanvas.getInstance($('#sortSheet'))?.hide();
    }));
    const syncSortSheet = () => $$('#sortSheet [data-sort]').forEach(b => b.classList.toggle('active', b.dataset.sort === sort));
    // other categories strip
    const oc = $('#otherCats');
    if (oc) oc.innerHTML = Object.entries(CATEGORY_META).filter(([k]) => k !== key).map(([k, m]) => `<a href="${k}.html" class="oc-card" data-anim="fade-up"><img src="${m.banner}" alt="${m.title}" loading="lazy"><span>${m.title}<i class="bi bi-arrow-right"></i></span></a>`).join('');
    const qf = new URLSearchParams(location.search).get('filter');
    const qChip = qf && $(`#filterChips [data-filter="${qf}"]`);
    if (qChip) { filter = qf; $$('#filterChips .chip').forEach(x => x.classList.toggle('active', x === qChip)); }
    draw(); drawn = true;
    if (meta) document.title = `${meta.title} | Lumièra — More Than Jewelry`;
  }

  function renderCollections() {
    $$('[data-collection]').forEach(row => {
      const tag = row.dataset.collection;
      row.innerHTML = PRODUCTS.filter(p => p.tags.includes(tag)).map(p => card(p)).join('');
    });
    // tab scroll spy
    const tabs = $$('.coll-tabs a');
    const obs = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) {
        tabs.forEach(t => t.classList.toggle('active', t.getAttribute('href') === '#' + en.target.id));
        const act = $('.coll-tabs a.active'); act?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
      }
    }), { rootMargin: '-45% 0px -50% 0px' });
    $$('.coll-section').forEach(s => obs.observe(s));
  }

  function renderGifts() {
    const grid = $('#giftGrid'); if (!grid) return;
    const gifts = PRODUCTS.filter(p => p.tags.includes('gift'));
    const draw = (b, first) => {
      const list = gifts.filter(p => b === 'all' ? true : b === 'u20' ? p.price < 20000 : b === '20-50' ? p.price >= 20000 && p.price <= 50000 : p.price > 50000);
      grid.innerHTML = list.map(p => card(p)).join('');
      if (window.gsap && !first) gsap.fromTo($$('.p-card', grid), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .06, duration: .6, ease: 'power3.out' });
    };
    $$('#budgetChips .chip').forEach(c => c.addEventListener('click', () => {
      $$('#budgetChips .chip').forEach(x => x.classList.remove('active')); c.classList.add('active'); draw(c.dataset.budget);
    }));
    draw('all', true);
  }

  function renderOffers() {
    const grid = $('#offerGrid'); if (grid) grid.innerHTML = PRODUCTS.filter(p => p.old).map(p => card(p)).join('');
    // countdown to end of the current month
    const cd = $('#countdown'); if (!cd) return;
    const now = new Date(); const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
    const tick = () => {
      let s = Math.max(0, Math.floor((end - new Date()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      cd.innerHTML = [[d, 'Days'], [h, 'Hours'], [m, 'Mins'], [s, 'Secs']].map(([v, l]) => `<div><b>${String(v).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
    };
    tick(); setInterval(tick, 1000);
  }

  function renderWishlist() {
    const grid = $('#wishGrid'), empty = $('#wishEmpty'), cnt = $('#wishTotal');
    const list = Wishlist.get().map(getProduct).filter(Boolean);
    grid.innerHTML = list.map(p => card(p)).join('');
    empty.classList.toggle('d-none', list.length > 0);
    grid.classList.toggle('d-none', list.length === 0);
    if (cnt) cnt.textContent = `${list.length} saved ${list.length === 1 ? 'piece' : 'pieces'}`;
    const rec = $('#wishRecommend');
    if (rec) rec.innerHTML = PRODUCTS.filter(p => p.tags.includes('best') && !Wishlist.has(p.id)).slice(0, 5).map(p => card(p)).join('');
  }

  function renderProduct() {
    const id = new URLSearchParams(location.search).get('id');
    const p = getProduct(id) || PRODUCTS[0];
    const meta = CATEGORY_META[p.cat];
    document.title = `${p.name} | Lumièra`;
    $('.ab-title') && ($('.ab-title').textContent = meta?.title || 'Product');
    $('.ab-sub') && ($('.ab-sub').textContent = 'Product Details');
    // recently viewed
    const RV = 'lumiera_recent';
    let recent = []; try { recent = JSON.parse(localStorage.getItem(RV)) || []; } catch { }
    recent = [p.id, ...recent.filter(x => x !== p.id)].slice(0, 8); localStorage.setItem(RV, JSON.stringify(recent));

    const liked = Wishlist.has(p.id);
    const gallery = p.gallery.length ? p.gallery : [p.img];
    const isRing = p.cat === 'rings';
    const waMsg = encodeURIComponent(`Hello Lumièra, I'm interested in "${p.name}" (${formatPrice(p.price)}). Please share more details.`);

    $('#productRoot').innerHTML = `
      <nav class="crumbs" aria-label="breadcrumb"><a href="index.html">Home</a><i class="bi bi-chevron-right"></i><a href="${p.cat}.html">${meta?.title}</a><i class="bi bi-chevron-right"></i><span>${p.name}</span></nav>
      <div class="row g-4 g-xl-5">
        <div class="col-lg-6">
          <div class="pd-gallery">
            <div class="pd-thumbs">${gallery.map((g, i) => `<button class="${i === 0 ? 'active' : ''}" data-i="${i}"><img src="${g}" alt=""></button>`).join('')}</div>
            <div class="pd-main">
              <div class="pd-track" id="pdTrack">${gallery.map(g => `<div class="pd-slide"><img src="${g}" alt="${p.name}"></div>`).join('')}</div>
              ${p.old ? `<span class="p-badge sale">-${off(p)}%</span>` : ''}
              <div class="pd-dots">${gallery.map((_, i) => `<span class="${i === 0 ? 'active' : ''}"></span>`).join('')}</div>
              <span class="pd-zoom-hint"><i class="bi bi-zoom-in"></i> Hover to zoom</span>
            </div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="pd-info">
            <span class="pd-cat">${meta?.title} · ${p.metal}</span>
            <h1 class="pd-title">${p.name}</h1>
            <div class="pd-rating"><span class="stars">${'<i class="bi bi-star-fill"></i>'.repeat(Math.round(p.rating))}</span> ${p.rating.toFixed(1)} <a href="#pdReviews">(${p.reviews} reviews)</a></div>
            <div class="pd-price">${formatPrice(p.price)}${p.old ? `<del>${formatPrice(p.old)}</del><span class="save">Save ${off(p)}%</span>` : ''}</div>
            <p class="pd-tax">Indicative price incl. of making charges. Final price as per today's gold rate.</p>
            <p class="pd-desc">${p.desc}</p>
            <div class="pd-option">
              <h6>Metal</h6>
              <div class="chip-row">${['Yellow Gold', 'Rose Gold', 'White Gold'].map((m, i) => `<button class="chip ${p.metal.includes(m.split(' ')[0]) || (i === 0 && !/Rose|White/.test(p.metal)) ? 'active' : ''}">${m}</button>`).join('')}</div>
            </div>
            ${isRing ? `<div class="pd-option"><h6>Available sizes <a href="faq.html#size">Size guide</a></h6><div class="chip-row">${[8, 10, 12, 14, 16, 18].map((s, i) => `<button class="chip ${i === 2 ? 'active' : ''}">${s}</button>`).join('')}</div></div>` : ''}
            <div class="pd-actions">
              <button class="btn-like-lg ${liked ? 'liked' : ''}" data-like="${p.id}"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i><span class="lbl">${liked ? 'Liked' : 'Add to Wishlist'}</span></button>
              <a class="btn-gold" href="https://wa.me/${WA_NUMBER}?text=${waMsg}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Enquire on WhatsApp</a>
              <a class="btn-outline-dark-lum" href="contact.html#enquiry"><i class="bi bi-calendar-heart"></i> Book Store Visit</a>
              <button class="btn-icon" id="shareBtn" aria-label="Share"><i class="bi bi-share"></i></button>
            </div>
            <div class="pd-trust">
              <div><i class="bi bi-shield-check"></i><span>BIS Hallmarked</span></div>
              <div><i class="bi bi-award"></i><span>Certified Stones</span></div>
              <div><i class="bi bi-arrow-repeat"></i><span>Lifetime Exchange</span></div>
              <div><i class="bi bi-gift"></i><span>Gift Packaging</span></div>
            </div>
            <div class="accordion lum-acc" id="pdAcc">
              ${acc('spec', 'Specifications', `<table class="spec"><tr><td>Metal</td><td>${p.metal}</td></tr><tr><td>Purity</td><td>${p.purity}</td></tr><tr><td>Approx. weight</td><td>${p.weight}</td></tr><tr><td>Stone</td><td>${p.stone}</td></tr><tr><td>Product code</td><td>LUM-${p.id.slice(0, 6).toUpperCase()}</td></tr></table>`, true)}
              ${acc('care', 'Jewellery Care', 'Store each piece separately in the Lumièra pouch. Avoid perfume, chlorine and harsh chemicals. Wipe gently with a soft cloth after wearing. Complimentary professional cleaning at any of our boutiques.')}
              ${acc('cert', 'Certification & Exchange', 'Every piece is BIS hallmarked and diamonds above 0.30 ct come with IGI/GIA certification. Enjoy lifetime exchange at the prevailing gold rate.')}
            </div>
          </div>
        </div>
      </div>`;

    // Reviews
    $('#pdReviews').innerHTML = `
      <div class="rv-summary" data-anim="fade-up"><b>${p.rating.toFixed(1)}</b><div class="stars">${'<i class="bi bi-star-fill"></i>'.repeat(5)}</div><span>Based on ${p.reviews} reviews</span></div>
      <div class="rv-list">${TESTIMONIALS.slice(0, 3).map(r => `<div class="t-card" data-anim-card><img src="${r.img}" alt="${r.name}"><div><div class="stars">${'<i class="bi bi-star-fill"></i>'.repeat(5)}</div><p>“${r.text}”</p><div class="t-meta"><b>${r.name}</b><span><i class="bi bi-patch-check-fill"></i> Verified Buyer</span></div></div></div>`).join('')}</div>`;

    // Related & recent
    $('#related').innerHTML = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 5).map(x => card(x)).join('');
    const rv = recent.filter(x => x !== p.id).map(getProduct).filter(Boolean);
    if (rv.length) $('#recent').innerHTML = rv.slice(0, 5).map(x => card(x)).join(''); else $('#recentWrap')?.remove();

    // Mobile sticky bar
    body.insertAdjacentHTML('beforeend', `<div class="pd-sticky"><button class="btn-like-sq ${liked ? 'liked' : ''}" data-like="${p.id}" aria-label="Wishlist"><i class="bi ${liked ? 'bi-heart-fill' : 'bi-heart'}"></i></button><a class="btn-gold flex-grow-1" href="https://wa.me/${WA_NUMBER}?text=${waMsg}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> Enquire Now</a><a class="btn-dark-sq" href="contact.html#enquiry" aria-label="Book visit"><i class="bi bi-calendar-heart"></i></a></div>`);

    // Gallery behaviour
    const track = $('#pdTrack'), thumbs = $$('.pd-thumbs button'), dots = $$('.pd-dots span');
    const setActive = i => { thumbs.forEach((t, k) => t.classList.toggle('active', k === i)); dots.forEach((d, k) => d.classList.toggle('active', k === i)); };
    thumbs.forEach(t => t.addEventListener('click', () => { const i = +t.dataset.i; track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' }); setActive(i); }));
    track.addEventListener('scroll', () => setActive(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
    $$('.pd-slide').forEach(s => {
      const img = s.querySelector('img');
      s.addEventListener('mousemove', e => { if (isMobile()) return; const r = s.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; img.style.transform = 'scale(1.8)'; });
      s.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });
    $$('.pd-option .chip-row').forEach(row => row.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; $$('.chip', row).forEach(x => x.classList.remove('active')); c.classList.add('active'); }));
    $('#shareBtn').addEventListener('click', async () => {
      try { if (navigator.share) await navigator.share({ title: p.name, text: `Look at ${p.name} from Lumièra`, url: location.href }); else { await navigator.clipboard.writeText(location.href); toast('<i class="bi bi-link-45deg"></i> Link copied'); } } catch { }
    });
  }
  const acc = (id, title, content, open = false) => `
    <div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button ${open ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#acc-${id}">${title}</button></h2>
    <div id="acc-${id}" class="accordion-collapse collapse ${open ? 'show' : ''}" data-bs-parent="#pdAcc"><div class="accordion-body">${content}</div></div></div>`;

  function initContact() {
    const f = $('#enquiryForm'); if (!f) return;
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add('was-validated'); return; }
      f.classList.remove('was-validated'); f.reset();
      toast('<i class="bi bi-check-circle-fill"></i> Thank you! Our stylist will contact you shortly.');
    });
  }

  /* ---------------- Animations (GSAP + ScrollTrigger) ---------------- */
  function initAnimations() {
    if (!window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { gsap.set('[data-anim], [data-anim-card], [data-anim-cat]', { clearProps: 'all', opacity: 1 }); return; }

    // Hero
    const hero = $('.hero');
    if (hero) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-bg img', { scale: 1.18, duration: 2.2, ease: 'power2.out' })
        .from('.hero .line > span', { yPercent: 110, duration: 1.1, stagger: .12 }, 0.2)
        .from('.hero-sub', { y: 20, opacity: 0, duration: .8 }, 0.7)
        .from('.hero .btn-gold', { y: 20, opacity: 0, duration: .8 }, 0.85)
        .from('.hero-feats > div', { y: 20, opacity: 0, duration: .7, stagger: .1 }, 1)
        .from('.hero-script', { opacity: 0, x: 30, rotate: -8, duration: 1.4 }, 1);
      gsap.to('.hero-bg img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-content', { yPercent: -20, opacity: .2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Page hero (inner)
    if ($('.page-hero')) {
      gsap.from('.page-hero-img img', { scale: 1.2, duration: 1.8, ease: 'power2.out' });
      gsap.from('.page-hero .ph-anim', { y: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .15 });
      gsap.to('.page-hero-img img', { yPercent: 15, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } });
    }

    // Category circles
    ScrollTrigger.batch('[data-anim-cat]', {
      start: 'top 92%', once: true,
      onEnter: els => gsap.fromTo(els, { y: 40, scale: .8, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: .07, duration: .8, ease: 'back.out(1.6)' })
    });

    // Generic fades
    $$('[data-anim="fade-up"]').forEach(el => gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
    $$('[data-anim="fade-left"]').forEach(el => gsap.fromTo(el, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $$('[data-anim="fade-right"]').forEach(el => gsap.fromTo(el, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
    $$('[data-anim="zoom"]').forEach(el => gsap.fromTo(el, { scale: .92, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    // Section titles - letter-ish reveal
    $$('.sec-title').forEach(el => gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.2, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

    // Product / testimonial cards
    ScrollTrigger.batch('[data-anim-card]', {
      start: 'top 94%', once: true,
      onEnter: els => gsap.fromTo(els, { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: .08, duration: .9, ease: 'power3.out', overwrite: true })
    });

    // Parallax images inside banners
    $$('[data-parallax] img').forEach(img => gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('[data-parallax]'), start: 'top bottom', end: 'bottom top', scrub: true } }));

    // Trust bar icons
    ScrollTrigger.batch('.trust-item', { start: 'top 92%', once: true, onEnter: els => gsap.fromTo(els, { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .12, duration: .8, ease: 'power3.out' }) });

    // Counters
    $$('[data-count]').forEach(el => {
      const end = +el.dataset.count; const o = { v: 0 };
      gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-IN') + (el.dataset.suffix || '') });
    });

    // Timeline line draw
    const tlLine = $('.process-line span');
    if (tlLine) gsap.fromTo(tlLine, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.process', start: 'top 70%', end: 'bottom 70%', scrub: true } });

    // Footer
    gsap.from('.site-footer .f-grid > *', { y: 40, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.f-grid', start: 'top 92%', once: true } });
    gsap.from('.f-word span', { yPercent: 100, opacity: 0, stagger: .07, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.f-word', start: 'top 98%', once: true } });
    gsap.fromTo('.nl-media img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.nl-card', start: 'top bottom', end: 'bottom top', scrub: true } });

    // Refresh after images load
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  /* ---------------- Preloader & page transitions ---------------- */
  function initPreloader() {
    const pl = $('#preloader'); if (!pl) return;
    const done = () => {
      if (window.gsap) gsap.to(pl, { yPercent: -100, duration: .9, ease: 'power4.inOut', onComplete: () => pl.remove() });
      else pl.remove();
    };
    if (sessionStorage.getItem('lum_seen') || location.search.includes('nopl')) { pl.remove(); return; }
    sessionStorage.setItem('lum_seen', '1');
    if (document.readyState === 'complete') setTimeout(done, 500); else window.addEventListener('load', () => setTimeout(done, 400));
    setTimeout(() => document.body.contains(pl) && done(), 3500);
  }

  function initTransitions() {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || a.target === '_blank' || e.ctrlKey || e.metaKey) return;
      const [path] = href.split('#');
      if (!path || path === FILE) return;
      e.preventDefault();
      body.classList.add('leaving');
      setTimeout(() => location.href = href, 220);
    });
    window.addEventListener('pageshow', () => body.classList.remove('leaving'));
  }

  /* ---------------- Init ---------------- */
  renderHeader();
  renderFooter();
  ({ home: renderHome, category: renderCategory, collections: renderCollections, gifts: renderGifts, offers: renderOffers, wishlist: renderWishlist, product: renderProduct, contact: initContact }[PAGE] || (() => { }))();
  if ($('#testimonials') && PAGE !== 'home') renderTestimonials();
  updateWishCount();
  initSearch();
  initHeader();
  initPreloader();
  initTransitions();
  initAnimations();

  window.LUM = { toast, Wishlist, card };
})();
