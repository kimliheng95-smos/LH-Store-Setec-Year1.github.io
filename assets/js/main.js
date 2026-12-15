/**
 * LH Store - Main JavaScript
 * Shared UI interactions: AOS animations, mobile navigation, scroll-spy,
 * interactive Cart & Wishlist drawers, Quick View modal, live search, and toasts.
 */

document.addEventListener("DOMContentLoaded", function () {
  const isKh =
    window.location.pathname.includes("_kh") ||
    document.documentElement.lang === "km";

  const t = {
    myCart: isKh ? "កន្ត្រករបស់ខ្ញុំ" : "My Cart",
    wishlist: isKh ? "បញ្ជីចំណូលចិត្ត (Favorites)" : "My Favorites",
    profile: isKh ? "គណនីរបស់ខ្ញុំ (Profile)" : "My Profile",
    emptyCart: isKh
      ? "កន្ត្រកទំនិញរបស់អ្នកនៅទទេ"
      : "Your shopping cart is empty",
    emptyWishlist: isKh
      ? "មិនទាន់មានទំនិញក្នុងបញ្ជីចំណូលចិត្តទេ"
      : "Your favorites list is empty",
    subtotal: isKh ? "សរុបបណ្តោះអាសន្ន" : "Subtotal",
    checkout: isKh ? "បង់ប្រាក់តាម ABA KHQR" : "Pay with ABA KHQR",
    addAllToCart: isKh ? "ដាក់ចូលកន្ត្រកទាំងអស់" : "Add All to Cart",
    saveProfile: isKh ? "រក្សាទុកព័ត៌មាន" : "Save Profile",
    profileSaved: isKh ? "បានរក្សាទុកព័ត៌មានគណនី!" : "Profile updated!",
    personalInfo: isKh ? "ព័ត៌មានផ្ទាល់ខ្លួន" : "Personal Information",
    orderHistory: isKh ? "ប្រវត្តិការបញ្ជាទិញ" : "Order History",
    noOrders: isKh ? "មិនទាន់មានប្រវត្តិបញ្ជាទិញទេ" : "No orders yet",
    fullName: isKh ? "ឈ្មោះពេញ" : "Full Name",
    phone: isKh ? "លេខទូរស័ព្ទ" : "Phone Number",
    address: isKh ? "អាសយដ្ឋានដឹកជញ្ជូន" : "Delivery Address",
    abaTitle: isKh ? "ទូទាត់ប្រាក់ ABA KHQR" : "ABA KHQR Payment",
    eduBannerBadge: isKh ? "សម្រាប់ការសិក្សា" : "Educational Demo",
    eduBannerText: isKh
      ? "គេហទំព័រនេះបង្កើតឡើងសម្រាប់តែគោលបំណងសិក្សា និងបង្ហាញស្នាដៃនិស្សិតប៉ុណ្ណោះ មិនមែនសម្រាប់ការលក់ដូរ ឬប្រតិបត្តិការពាណិជ្ជកម្មពិតប្រាកដឡើយ។"
      : "This website is a student project created strictly for educational purposes only — not for real commercial sales or live transactions.",
    eduAbaNote: isKh
      ? "សម្គាល់៖ នេះជាការសាកល្បងសម្រាប់គម្រោងសិក្សាប៉ុណ្ណោះ មិនមែនជាការលក់ទំនិញពិតប្រាកដទេ។"
      : "Notice: Educational project demo only — not a real commercial store or live sale.",
    eduFooterText: isKh
      ? "<strong>បញ្ជាក់៖</strong> គេហទំព័រ LH Store នេះត្រូវបានបង្កើតឡើងក្នុងគោលបំណងសិក្សាតែប៉ុណ្ណោះ មិនមែនសម្រាប់ការលក់ដូរ ឬរកប្រាក់ចំណេញណាមួយឡើយ។"
      : "<strong>Disclaimer:</strong> LH Store is built strictly for educational and academic demonstration purposes only, not for commercial sales.",
    scanToPay: isKh
      ? "ស្កេន QR តាម ABA Mobile ដើម្បីទូទាត់"
      : "Scan with ABA Mobile or any KHQR app",
    confirmPaid: isKh ? "បញ្ជាក់ថាបានបង់ប្រាក់រួច" : "Confirm Payment Completed",
    copyKhqr: isKh ? "ចម្លងកូដ KHQR" : "Copy KHQR String",
    khqrCopied: isKh ? "បានចម្លងកូដ KHQR!" : "KHQR string copied!",
    paidStatus: isKh ? "បានទូទាត់" : "Paid",
    addToCart: isKh ? "ដាក់ចូលកន្ត្រក" : "Add to Cart",
    addedToCart: isKh ? "បានដាក់ចូលកន្ត្រក" : "Added to cart",
    addedWishlist: isKh ? "បានរក្សាទុកក្នុងចំណូលចិត្ត" : "Saved to favorites",
    removedWishlist: isKh ? "បានដកចេញពីចំណូលចិត្ត" : "Removed from favorites",
    checkoutSuccess: isKh
      ? "ទូទាត់ប្រាក់ជោគជ័យ! អរគុណសម្រាប់ការបញ្ជាទិញ។"
      : "Payment confirmed! Thank you for your order.",
    subscribed: isKh
      ? "អរគុណសម្រាប់ការចុះឈ្មោះទទួលព័ត៌មាន!"
      : "Subscribed to LH Store updates!",
    invalidEmail: isKh
      ? "សូមបញ្ចូលអ៊ីមែលឲ្យបានត្រឹមត្រូវ"
      : "Please enter a valid email address",
    contactSent: isKh
      ? "សាររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ!"
      : "Message sent! We will get back to you soon.",
    accountDemo: isKh
      ? "គណនីអតិថិជន (Demo Mode)"
      : "Guest Account (Demo Mode)",
    noResults: isKh ? "រកមិនឃើញទំនិញទេ" : "No matching products found",
    inStock: isKh ? "មានក្នុងស្តុក • ដឹកជញ្ជូនរហ័ស" : "In Stock • Fast Delivery",
    quickDesc: isKh
      ? "ផលិតផលគុណភាពខ្ពស់ពីហាង LH Store ជាមួយការធានាគុណភាព និងតម្លៃសមរម្យ។"
      : "Quality-verified product from LH Store with fast local delivery and best-price guarantee.",
  };

  // =========================================================================
  // 0. Educational Purpose Disclaimer Banner & Footer Notice
  // =========================================================================
  if (!sessionStorage.getItem("lh_edu_banner_closed")) {
    const eduBanner = document.createElement("div");
    eduBanner.className = "lh-edu-banner";
    eduBanner.innerHTML = `
      <span class="lh-edu-banner-badge"><i class="bi bi-mortarboard-fill"></i> ${t.eduBannerBadge}</span>
      <span class="lh-edu-banner-text">${t.eduBannerText}</span>
      <button class="lh-edu-banner-close" aria-label="Close notice"><i class="bi bi-x-lg"></i></button>
    `;
    document.body.insertBefore(eduBanner, document.body.firstChild);
    eduBanner
      .querySelector(".lh-edu-banner-close")
      .addEventListener("click", () => {
        sessionStorage.setItem("lh_edu_banner_closed", "1");
        eduBanner.remove();
      });
  }

  const footerEl = document.querySelector("footer");
  if (footerEl) {
    const footerDisclaimer = document.createElement("div");
    footerDisclaimer.className = "lh-footer-disclaimer";
    footerDisclaimer.innerHTML = `<i class="bi bi-info-circle" style="color:#fb923c;margin-right:6px;"></i>${t.eduFooterText}`;
    footerEl.appendChild(footerDisclaimer);
  }

  // =========================================================================
  // 1. AOS & Navigation / Scroll-Spy (Existing Core)
  // =========================================================================
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 850,
      once: false,
      mirror: true,
      easing: "ease-out-cubic",
      offset: 70,
    });
  }

  // Clickable Logo -> Home
  const logoEl = document.querySelector(".logo");
  if (logoEl) {
    logoEl.title = isKh ? "ទៅទំព័រដើម" : "Go to Home";
    logoEl.addEventListener("click", function () {
      window.location.href = isKh ? "index_kh.html" : "index.html";
    });
  }

  // Mobile Navbar Toggle (Home pages)
  const navToggleBtn = document.getElementById("navToggleBtn");
  const navLinksContainer = document.getElementById("navLinksContainer");
  const toggleIcon = document.getElementById("toggleIcon");

  if (navToggleBtn && navLinksContainer) {
    navToggleBtn.addEventListener("click", function () {
      navLinksContainer.classList.toggle("show");
      if (toggleIcon) {
        if (navLinksContainer.classList.contains("show")) {
          toggleIcon.classList.replace("bi-chevron-down", "bi-chevron-up");
        } else {
          toggleIcon.classList.replace("bi-chevron-up", "bi-chevron-down");
        }
      }
    });
  }

  // Mobile Products Dropdown (Category & Contact pages)
  const mobileProducts =
    document.getElementById("mobileProducts") ||
    document.querySelector(".mobile-products");
  const mobileProductsBtn =
    document.getElementById("mobileProductsBtn") ||
    document.getElementById("mobileProductsButton") ||
    document.querySelector(".mobile-products-btn") ||
    document.querySelector(".mobile-products-button");
  const productsArrow = document.getElementById("productsArrow");

  const updateProductsArrow = (isOpen) => {
    if (!productsArrow) return;
    productsArrow.classList.toggle("bi-chevron-up", isOpen);
    productsArrow.classList.toggle("bi-chevron-down", !isOpen);
  };

  if (mobileProducts && mobileProductsBtn) {
    mobileProductsBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = mobileProducts.classList.toggle("open");
      updateProductsArrow(isOpen);
    });

    document.addEventListener("click", function (event) {
      if (!mobileProducts.contains(event.target)) {
        mobileProducts.classList.remove("open");
        updateProductsArrow(false);
      }
    });
  }

  const mobileLinks = document.querySelectorAll(".mobile-products-menu a");
  mobileLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      mobileLinks.forEach((item) => item.classList.remove("active"));
      this.classList.add("active");
      if (mobileProducts) {
        mobileProducts.classList.remove("open");
        updateProductsArrow(false);
      }
    });
  });

  // Sidebar Filter Active State
  const filterItems = document.querySelectorAll(".filter-group .filter-item");
  filterItems.forEach(function (item) {
    const link = item.querySelector("a");
    if (!link) return;

    link.addEventListener("click", function () {
      const href = this.getAttribute("href");
      if (!href || href.startsWith("#")) {
        filterItems.forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
      }
    });
  });

  // Scroll-Spy for Category Product Sections
  const sections = document.querySelectorAll(".product-grid > div[id]");
  if (sections.length > 0 && filterItems.length > 0) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            let currentSectionId = "";
            const scrollPosition = window.scrollY + 220;

            sections.forEach(function (section) {
              if (scrollPosition >= section.offsetTop) {
                currentSectionId = section.getAttribute("id");
              }
            });

            if (currentSectionId) {
              filterItems.forEach(function (item) {
                const link = item.querySelector("a");
                if (link) {
                  const isMatch =
                    link.getAttribute("href") === `#${currentSectionId}`;
                  item.classList.toggle("active", isMatch);
                }
              });
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true },
    );
  }

  // =========================================================================
  // 2. Toast Notifications
  // =========================================================================
  const toastContainer = document.createElement("div");
  toastContainer.className = "lh-toast-container";
  document.body.appendChild(toastContainer);

  function showToast(message, iconClass = "bi-check-circle-fill") {
    const toast = document.createElement("div");
    toast.className = "lh-toast";
    toast.innerHTML = `<i class="bi ${iconClass}"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  // =========================================================================
  // 2.5 ABA KHQR Service (Ported from KhqrService)
  // =========================================================================
  class KhqrService {
    static merchantName = "LIHENG KIM";
    static merchantCity = "Phnom Penh";

    static _tlv(tag, value) {
      const len = String(value.length).padStart(2, "0");
      return `${tag}${len}${value}`;
    }

    static generateDynamicKhqr({
      amountUsd,
      billNumber = "",
      name = KhqrService.merchantName,
      city = KhqrService.merchantCity,
    }) {
      const safeName = name.length > 25 ? name.substring(0, 25) : name;
      const safeCity = city.length > 15 ? city.substring(0, 15) : city;
      const formattedAmount = Number(amountUsd).toFixed(2);

      const tag29 = KhqrService._tlv(
        "29",
        `${KhqrService._tlv("00", "abaakhppxxx@abaa")}` +
          `${KhqrService._tlv("01", "012319648")}` +
          `${KhqrService._tlv("02", "ABA Bank")}`,
      );

      const tag40 = KhqrService._tlv(
        "40",
        `${KhqrService._tlv("00", "abaP2P")}` +
          `${KhqrService._tlv("01", "3431AECC5DA8")}` +
          `${KhqrService._tlv("02", "012319648")}` +
          `${KhqrService._tlv("03", "012319646")}` +
          `${KhqrService._tlv("04", "Dual")}`,
      );

      const additionalData =
        billNumber && billNumber.length > 0
          ? KhqrService._tlv("62", KhqrService._tlv("01", billNumber))
          : "";

      const nowMs = Date.now();
      const expMs = nowMs + 15 * 60 * 1000;
      const timestampTag = KhqrService._tlv(
        "99",
        `${KhqrService._tlv("00", String(nowMs))}${KhqrService._tlv("01", String(expMs))}`,
      );

      const payloadWithoutCrc =
        `${KhqrService._tlv("00", "01")}` +
        `${KhqrService._tlv("01", "12")}` +
        `${tag29}` +
        `${tag40}` +
        `${KhqrService._tlv("52", "5999")}` +
        `${KhqrService._tlv("53", "840")}` +
        `${KhqrService._tlv("54", formattedAmount)}` +
        `${KhqrService._tlv("58", "KH")}` +
        `${KhqrService._tlv("59", safeName)}` +
        `${KhqrService._tlv("60", safeCity)}` +
        `${additionalData}` +
        `${timestampTag}` +
        `6304`;

      const crc = KhqrService._crc16Ccitt(payloadWithoutCrc);
      return `${payloadWithoutCrc}${crc}`;
    }

    static _crc16Ccitt(input) {
      let crc = 0xffff;
      for (let i = 0; i < input.length; i++) {
        crc ^= input.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++) {
          if ((crc & 0x8000) !== 0) {
            crc = ((crc << 1) ^ 0x1021) & 0xffff;
          } else {
            crc = (crc << 1) & 0xffff;
          }
        }
      }
      return crc.toString(16).toUpperCase().padStart(4, "0");
    }
  }

  // =========================================================================
  // 3. Persistent Cart, Wishlist, Profile & Orders State
  // =========================================================================
  const CART_KEY = "lh_store_cart_v1";
  const WISH_KEY = "lh_store_wish_v1";
  const PROFILE_KEY = "lh_store_profile_v1";
  const ORDERS_KEY = "lh_store_orders_v1";

  let cart = [];
  let wishlist = [];
  let userProfile = {
    name: "Kim Liheng",
    phone: "+855 85 20 75 42",
    address: "Phnom Penh, Cambodia",
  };
  let orders = [];

  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    wishlist = JSON.parse(localStorage.getItem(WISH_KEY) || "[]");
    const savedProfile = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
    if (savedProfile) userProfile = { ...userProfile, ...savedProfile };
    orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch (e) {
    cart = [];
    wishlist = [];
    orders = [];
  }

  function saveState() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(WISH_KEY, JSON.stringify(wishlist));
    localStorage.setItem(PROFILE_KEY, JSON.stringify(userProfile));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function parsePrice(priceText) {
    const match = (priceText || "").replace(/,/g, "").match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  }

  function extractProductData(card) {
    const imgEl = card.querySelector("img");
    const nameEl = card.querySelector(".product-name");
    const priceEl = card.querySelector(".price");
    const rawPriceText = priceEl ? priceEl.textContent.trim() : "$0.00";
    const priceNum = parsePrice(rawPriceText);
    const name = nameEl ? nameEl.textContent.trim() : "Product";
    const img = imgEl ? imgEl.src : "";
    const id = `${name.toLowerCase().replace(/[^a-z0-9\u1780-\u17ff]+/g, "-")}-${priceNum}`;
    return { id, name, price: priceNum, priceText: rawPriceText, img };
  }

  // =========================================================================
  // 4. Header Icon Badges & Drawers / Quick View Modal
  // =========================================================================
  const iconsContainer = document.querySelector(".right-s1 .icons");
  let cartBadge = null;
  let wishBadge = null;

  if (iconsContainer) {
    const heartIcon = iconsContainer.querySelector(".bi-heart");
    const personIcon = iconsContainer.querySelector(".bi-person");
    const cartIcon = iconsContainer.querySelector(".bi-cart3");

    function wrapIcon(icon, withBadge) {
      if (!icon) return null;
      const wrap = document.createElement("span");
      wrap.className = "lh-icon-wrap";
      icon.parentNode.insertBefore(wrap, icon);
      wrap.appendChild(icon);
      if (withBadge) {
        const badge = document.createElement("span");
        badge.className = "lh-badge is-zero";
        badge.textContent = "0";
        wrap.appendChild(badge);
        return { wrap, badge };
      }
      return { wrap, badge: null };
    }

    const heartWrapped = wrapIcon(heartIcon, true);
    const personWrapped = wrapIcon(personIcon, false);
    const cartWrapped = wrapIcon(cartIcon, true);

    if (heartWrapped) {
      wishBadge = heartWrapped.badge;
      heartWrapped.wrap.addEventListener("click", () => openDrawer("wishlist"));
    }
    if (personWrapped) {
      personWrapped.wrap.addEventListener("click", () => openDrawer("profile"));
    }
    if (cartWrapped) {
      cartBadge = cartWrapped.badge;
      cartWrapped.wrap.addEventListener("click", () => openDrawer("cart"));
    }
  }

  const moneyBox = document.querySelector(".right-s1 .money");
  if (moneyBox) {
    moneyBox.addEventListener("click", () => openDrawer("cart"));
  }

  // Overlay + Drawer + QuickView Modal
  const overlay = document.createElement("div");
  overlay.className = "lh-overlay";

  const drawer = document.createElement("aside");
  drawer.className = "lh-drawer";
  drawer.innerHTML = `
    <div class="lh-drawer-header">
      <h3 id="lhDrawerTitle"></h3>
      <button class="lh-close-btn" id="lhDrawerClose" aria-label="Close"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="lh-drawer-body" id="lhDrawerBody"></div>
    <div class="lh-drawer-footer" id="lhDrawerFooter"></div>
  `;

  const modal = document.createElement("div");
  modal.className = "lh-modal";
  modal.innerHTML = `
    <div class="lh-modal-body">
      <button class="lh-close-btn lh-modal-close" id="lhModalClose" aria-label="Close"><i class="bi bi-x-lg"></i></button>
      <img class="lh-modal-img" id="lhModalImg" src="" alt="Product" />
      <div class="lh-modal-info">
        <span class="lh-modal-badge">${t.inStock}</span>
        <h3 class="lh-modal-title" id="lhModalTitle"></h3>
        <div class="lh-modal-price" id="lhModalPrice"></div>
        <p class="lh-modal-desc">${t.quickDesc}</p>
        <div class="lh-qty-controls">
          <button class="lh-qty-btn" id="lhModalQtyMinus">-</button>
          <span id="lhModalQtyVal" style="font-weight:700;min-width:24px;text-align:center;">1</span>
          <button class="lh-qty-btn" id="lhModalQtyPlus">+</button>
        </div>
        <div class="lh-modal-actions">
          <button class="lh-primary-btn" id="lhModalAddCart">
            <i class="bi bi-cart3"></i> ${t.addToCart}
          </button>
        </div>
      </div>
    </div>
  `;

  const abaModal = document.createElement("div");
  abaModal.className = "lh-aba-modal";
  abaModal.innerHTML = `
    <div class="lh-aba-header">
      <div class="lh-aba-brand">
        <span class="lh-aba-badge">ABA</span>
        <span>${t.abaTitle}</span>
      </div>
      <button class="lh-close-btn" id="lhAbaClose" aria-label="Close"><i class="bi bi-x-lg"></i></button>
    </div>
    <div class="lh-aba-body">
      <div class="lh-khqr-card">
        <div class="lh-khqr-top">
          <span>KHQR</span>
          <span style="font-size:11px;font-weight:600;opacity:0.9;" id="lhKhqrBill"></span>
        </div>
        <div class="lh-khqr-info">
          <div class="lh-khqr-merchant">${KhqrService.merchantName}</div>
          <div class="lh-khqr-amount"><span id="lhKhqrAmount">0.00</span> <span>USD</span></div>
        </div>
        <div class="lh-khqr-qr-wrap">
          <img id="lhKhqrImg" src="" alt="ABA KHQR Code" />
          <div class="lh-khqr-timer">
            <i class="bi bi-clock"></i>
            <span id="lhKhqrTimer">15:00</span>
          </div>
          <p style="font-size:12px;color:var(--text-muted);text-align:center;">${t.scanToPay}</p>
        </div>
      </div>
      <div class="lh-aba-actions">
        <div class="lh-aba-edu-note">
          <i class="bi bi-info-circle-fill"></i>
          <span>${t.eduAbaNote}</span>
        </div>
        <button class="lh-primary-btn" id="lhAbaConfirmBtn">
          <i class="bi bi-check2-circle"></i> ${t.confirmPaid}
        </button>
        <button class="lh-secondary-btn" id="lhAbaCopyBtn">
          <i class="bi bi-clipboard"></i> ${t.copyKhqr}
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(drawer);
  document.body.appendChild(modal);
  document.body.appendChild(abaModal);

  let activeDrawerMode = null;
  let activeQuickProduct = null;
  let modalQty = 1;
  let abaTimerInterval = null;
  let currentKhqrPayload = "";
  let currentBillNumber = "";
  let currentOrderTotal = 0;

  function closeAllOverlays() {
    overlay.classList.remove("open");
    drawer.classList.remove("open");
    modal.classList.remove("open");
    abaModal.classList.remove("open");
    activeDrawerMode = null;
    if (abaTimerInterval) {
      clearInterval(abaTimerInterval);
      abaTimerInterval = null;
    }
  }

  overlay.addEventListener("click", closeAllOverlays);
  drawer.querySelector("#lhDrawerClose").addEventListener("click", closeAllOverlays);
  modal.querySelector("#lhModalClose").addEventListener("click", closeAllOverlays);
  abaModal.querySelector("#lhAbaClose").addEventListener("click", closeAllOverlays);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAllOverlays();
  });

  function updateHeaderTotals() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );

    if (cartBadge) {
      cartBadge.textContent = totalCount;
      cartBadge.classList.toggle("is-zero", totalCount === 0);
    }
    if (wishBadge) {
      wishBadge.textContent = wishlist.length;
      wishBadge.classList.toggle("is-zero", wishlist.length === 0);
    }
    if (moneyBox) {
      const amountEl = moneyBox.querySelector("p:last-child");
      if (amountEl) amountEl.textContent = `$${totalAmount.toFixed(2)}`;
    }
  }

  function syncCardWishlistIcons() {
    document.querySelectorAll(".product-card").forEach((card) => {
      const data = extractProductData(card);
      const isWished = wishlist.some((w) => w.id === data.id);
      const heartBtn =
        card.querySelector(".action-btn .bi-heart, .action-btn .bi-heart-fill")
          ?.closest(".action-btn") ||
        card.querySelector(".card-icons .bi-heart, .card-icons .bi-heart-fill");

      if (heartBtn) {
        heartBtn.classList.toggle("wishlisted", isWished);
        const icon = heartBtn.classList.contains("bi")
          ? heartBtn
          : heartBtn.querySelector("i");
        if (icon) {
          icon.classList.toggle("bi-heart-fill", isWished);
          icon.classList.toggle("bi-heart", !isWished);
        }
      }
    });
  }

  function addToCart(product, qty = 1) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ ...product, qty });
    }
    saveState();
    updateHeaderTotals();
    if (activeDrawerMode === "cart") renderDrawer();
    showToast(`${t.addedToCart}: ${product.name}`);
  }

  function toggleWishlist(product) {
    const idx = wishlist.findIndex((item) => item.id === product.id);
    if (idx >= 0) {
      wishlist.splice(idx, 1);
      showToast(t.removedWishlist, "bi-heart");
    } else {
      wishlist.push(product);
      showToast(t.addedWishlist, "bi-heart-fill");
    }
    saveState();
    updateHeaderTotals();
    syncCardWishlistIcons();
    if (activeDrawerMode === "wishlist") renderDrawer();
  }

  function renderDrawer() {
    const titleEl = drawer.querySelector("#lhDrawerTitle");
    const bodyEl = drawer.querySelector("#lhDrawerBody");
    const footerEl = drawer.querySelector("#lhDrawerFooter");

    if (activeDrawerMode === "cart") {
      titleEl.innerHTML = `<i class="bi bi-cart3" style="color:var(--primary)"></i> ${t.myCart}`;
      if (cart.length === 0) {
        bodyEl.innerHTML = `<div class="lh-empty-state"><i class="bi bi-cart-x"></i><p>${t.emptyCart}</p></div>`;
        footerEl.innerHTML = "";
        return;
      }

      bodyEl.innerHTML = cart
        .map(
          (item, index) => `
          <div class="lh-drawer-item">
            <img src="${item.img}" alt="${item.name}" />
            <div class="lh-drawer-item-info">
              <div class="lh-drawer-item-title">${item.name}</div>
              <div class="lh-drawer-item-price">$${(item.price * item.qty).toFixed(2)}</div>
              <div class="lh-qty-controls">
                <button class="lh-qty-btn" data-action="dec" data-idx="${index}">-</button>
                <span style="font-size:13px;font-weight:700;">${item.qty}</span>
                <button class="lh-qty-btn" data-action="inc" data-idx="${index}">+</button>
              </div>
            </div>
            <button class="lh-remove-btn" data-action="del" data-idx="${index}" title="Remove"><i class="bi bi-trash3"></i></button>
          </div>
        `,
        )
        .join("");

      const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
      footerEl.innerHTML = `
        <div class="lh-subtotal-row">
          <span>${t.subtotal}</span>
          <strong>$${subtotal.toFixed(2)}</strong>
        </div>
        <button class="lh-primary-btn" id="lhCheckoutBtn">
          <i class="bi bi-bag-check"></i> ${t.checkout}
        </button>
      `;

      bodyEl.querySelectorAll("[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.idx, 10);
          const action = btn.dataset.action;
          if (action === "inc") cart[idx].qty += 1;
          if (action === "dec") {
            cart[idx].qty -= 1;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
          }
          if (action === "del") cart.splice(idx, 1);
          saveState();
          updateHeaderTotals();
          renderDrawer();
        });
      });

      footerEl.querySelector("#lhCheckoutBtn").addEventListener("click", () => {
        openAbaPayment(subtotal);
      });
    } else if (activeDrawerMode === "wishlist") {
      titleEl.innerHTML = `<i class="bi bi-heart-fill" style="color:var(--primary)"></i> ${t.wishlist}`;
      if (wishlist.length === 0) {
        bodyEl.innerHTML = `<div class="lh-empty-state"><i class="bi bi-heart"></i><p>${t.emptyWishlist}</p></div>`;
        footerEl.innerHTML = "";
        return;
      }

      bodyEl.innerHTML = wishlist
        .map(
          (item, index) => `
          <div class="lh-drawer-item">
            <img src="${item.img}" alt="${item.name}" />
            <div class="lh-drawer-item-info">
              <div class="lh-drawer-item-title">${item.name}</div>
              <div class="lh-drawer-item-price">$${item.price.toFixed(2)}</div>
              <div class="lh-qty-controls">
                <button class="lh-primary-btn" style="height:30px;font-size:12px;padding:0 12px;width:auto;" data-wish-cart="${index}">
                  <i class="bi bi-cart3"></i> ${t.addToCart}
                </button>
              </div>
            </div>
            <button class="lh-remove-btn" data-wish-del="${index}" title="Remove"><i class="bi bi-trash3"></i></button>
          </div>
        `,
        )
        .join("");

      footerEl.innerHTML = `
        <button class="lh-primary-btn" id="lhWishAddAllBtn">
          <i class="bi bi-cart-plus"></i> ${t.addAllToCart} (${wishlist.length})
        </button>
      `;

      footerEl.querySelector("#lhWishAddAllBtn").addEventListener("click", () => {
        wishlist.forEach((item) => {
          const existing = cart.find((c) => c.id === item.id);
          if (existing) existing.qty += 1;
          else cart.push({ ...item, qty: 1 });
        });
        saveState();
        updateHeaderTotals();
        showToast(`${t.addedToCart} (${wishlist.length})`);
      });

      bodyEl.querySelectorAll("[data-wish-cart]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.wishCart, 10);
          addToCart(wishlist[idx], 1);
        });
      });

      bodyEl.querySelectorAll("[data-wish-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.dataset.wishDel, 10);
          wishlist.splice(idx, 1);
          saveState();
          updateHeaderTotals();
          syncCardWishlistIcons();
          renderDrawer();
        });
      });
    } else if (activeDrawerMode === "profile") {
      titleEl.innerHTML = `<i class="bi bi-person-circle" style="color:var(--primary)"></i> ${t.profile}`;
      const initials = (userProfile.name || "LH")
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      const ordersHtml =
        orders.length === 0
          ? `<p style="font-size:13px;color:var(--text-muted);padding:8px 0;">${t.noOrders}</p>`
          : orders
              .slice(0, 5)
              .map(
                (o) => `
            <div class="lh-order-card">
              <div class="lh-order-top">
                <span>#${o.bill}</span>
                <span class="lh-order-status">${t.paidStatus} • $${Number(o.total).toFixed(2)}</span>
              </div>
              <div class="lh-order-sub">${o.itemsCount} items • ${o.date}</div>
            </div>
          `,
              )
              .join("");

      bodyEl.innerHTML = `
        <div class="lh-profile-hero">
          <div class="lh-profile-avatar">${initials || "LH"}</div>
          <div class="lh-profile-meta">
            <h4>${userProfile.name}</h4>
            <p>${userProfile.phone} • ${userProfile.address}</p>
          </div>
        </div>

        <div class="lh-profile-section-title">${t.personalInfo}</div>
        <div class="lh-profile-form">
          <div class="lh-profile-field">
            <label>${t.fullName}</label>
            <input type="text" id="lhProfName" value="${userProfile.name}" />
          </div>
          <div class="lh-profile-field">
            <label>${t.phone}</label>
            <input type="text" id="lhProfPhone" value="${userProfile.phone}" />
          </div>
          <div class="lh-profile-field">
            <label>${t.address}</label>
            <input type="text" id="lhProfAddr" value="${userProfile.address}" />
          </div>
        </div>

        <div class="lh-profile-section-title">${t.orderHistory}</div>
        ${ordersHtml}
      `;

      footerEl.innerHTML = `
        <button class="lh-primary-btn" id="lhSaveProfileBtn">
          <i class="bi bi-check2-circle"></i> ${t.saveProfile}
        </button>
      `;

      footerEl.querySelector("#lhSaveProfileBtn").addEventListener("click", () => {
        userProfile.name =
          bodyEl.querySelector("#lhProfName").value.trim() || "Kim Liheng";
        userProfile.phone =
          bodyEl.querySelector("#lhProfPhone").value.trim() || "+855 85 20 75 42";
        userProfile.address =
          bodyEl.querySelector("#lhProfAddr").value.trim() || "Phnom Penh";
        saveState();
        renderDrawer();
        showToast(t.profileSaved, "bi-person-check-fill");
      });
    }
  }

  function openAbaPayment(amountUsd) {
    drawer.classList.remove("open");
    modal.classList.remove("open");
    activeDrawerMode = null;

    currentOrderTotal = Number(amountUsd);
    currentBillNumber = `LH${Date.now().toString().slice(-6)}`;
    currentKhqrPayload = KhqrService.generateDynamicKhqr({
      amountUsd: currentOrderTotal,
      billNumber: currentBillNumber,
    });

    abaModal.querySelector("#lhKhqrBill").textContent = `#${currentBillNumber}`;
    abaModal.querySelector("#lhKhqrAmount").textContent =
      currentOrderTotal.toFixed(2);
    abaModal.querySelector("#lhKhqrImg").src =
      `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(currentKhqrPayload)}`;

    let secondsLeft = 15 * 60;
    const timerEl = abaModal.querySelector("#lhKhqrTimer");
    const updateTimerText = () => {
      const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
      const s = String(secondsLeft % 60).padStart(2, "0");
      timerEl.textContent = `${m}:${s}`;
    };
    updateTimerText();
    if (abaTimerInterval) clearInterval(abaTimerInterval);
    abaTimerInterval = setInterval(() => {
      secondsLeft -= 1;
      if (secondsLeft <= 0) {
        clearInterval(abaTimerInterval);
        abaTimerInterval = null;
        timerEl.textContent = "00:00";
        return;
      }
      updateTimerText();
    }, 1000);

    overlay.classList.add("open");
    abaModal.classList.add("open");
  }

  abaModal.querySelector("#lhAbaCopyBtn").addEventListener("click", () => {
    if (navigator.clipboard && currentKhqrPayload) {
      navigator.clipboard.writeText(currentKhqrPayload).then(() => {
        showToast(t.khqrCopied, "bi-clipboard-check");
      });
    }
  });

  abaModal.querySelector("#lhAbaConfirmBtn").addEventListener("click", () => {
    const itemsCount = cart.reduce((sum, i) => sum + i.qty, 0);
    orders.unshift({
      bill: currentBillNumber,
      total: currentOrderTotal,
      itemsCount,
      date: new Date().toLocaleDateString(),
    });
    cart = [];
    saveState();
    updateHeaderTotals();
    closeAllOverlays();
    showToast(t.checkoutSuccess, "bi-bag-check-fill");
  });

  function openDrawer(mode) {
    modal.classList.remove("open");
    abaModal.classList.remove("open");
    activeDrawerMode = mode;
    renderDrawer();
    overlay.classList.add("open");
    drawer.classList.add("open");
  }

  function openQuickView(product) {
    drawer.classList.remove("open");
    activeDrawerMode = null;
    activeQuickProduct = product;
    modalQty = 1;
    modal.querySelector("#lhModalImg").src = product.img;
    modal.querySelector("#lhModalTitle").textContent = product.name;
    modal.querySelector("#lhModalPrice").textContent =
      product.priceText || `$${product.price.toFixed(2)}`;
    modal.querySelector("#lhModalQtyVal").textContent = "1";
    overlay.classList.add("open");
    modal.classList.add("open");
  }

  modal.querySelector("#lhModalQtyMinus").addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty -= 1;
      modal.querySelector("#lhModalQtyVal").textContent = String(modalQty);
    }
  });
  modal.querySelector("#lhModalQtyPlus").addEventListener("click", () => {
    modalQty += 1;
    modal.querySelector("#lhModalQtyVal").textContent = String(modalQty);
  });
  modal.querySelector("#lhModalAddCart").addEventListener("click", () => {
    if (activeQuickProduct) {
      addToCart(activeQuickProduct, modalQty);
      closeAllOverlays();
    }
  });

  // Wire up all Product Cards
  const productCards = Array.from(document.querySelectorAll(".product-card"));
  productCards.forEach((card) => {
    const product = extractProductData(card);

    card.addEventListener("click", function (e) {
      const target = e.target;
      const actionBtn = target.closest(".action-btn");
      const cardIcon = target.closest(".card-icons i");

      if (actionBtn) {
        e.stopPropagation();
        if (actionBtn.querySelector(".bi-cart3")) {
          addToCart(product, 1);
        } else if (
          actionBtn.querySelector(".bi-heart") ||
          actionBtn.querySelector(".bi-heart-fill")
        ) {
          toggleWishlist(product);
        } else if (actionBtn.querySelector(".bi-eye")) {
          openQuickView(product);
        }
        return;
      }

      if (cardIcon) {
        e.stopPropagation();
        if (cardIcon.classList.contains("bi-cart3")) {
          addToCart(product, 1);
        } else if (
          cardIcon.classList.contains("bi-heart") ||
          cardIcon.classList.contains("bi-heart-fill")
        ) {
          toggleWishlist(product);
        } else if (cardIcon.classList.contains("bi-eye")) {
          openQuickView(product);
        }
        return;
      }

      openQuickView(product);
    });
  });

  updateHeaderTotals();
  syncCardWishlistIcons();

  // =========================================================================
  // 5. Home Page Carousel Arrows, Category Strip & Banner CTA
  // =========================================================================
  document.querySelectorAll(".products-section .product-title").forEach((header) => {
    const span = header.querySelector("span");
    const list = header.parentElement.querySelector(".product-list");
    if (span && list && span.textContent.includes("◀")) {
      const controls = document.createElement("div");
      controls.className = "lh-carousel-controls";
      controls.innerHTML = `
        <button class="lh-carousel-btn" aria-label="Previous"><i class="bi bi-chevron-left"></i></button>
        <button class="lh-carousel-btn" aria-label="Next"><i class="bi bi-chevron-right"></i></button>
      `;
      const [prevBtn, nextBtn] = controls.querySelectorAll("button");
      prevBtn.addEventListener("click", () =>
        list.scrollBy({ left: -520, behavior: "smooth" }),
      );
      nextBtn.addEventListener("click", () =>
        list.scrollBy({ left: 520, behavior: "smooth" }),
      );
      span.replaceWith(controls);
    }
  });

  const categoryPages = isKh
    ? ["health_kh.html", "fashion_kh.html", "kitchen_kh.html", "food_drink_kh.html"]
    : ["health.html", "fashion.html", "kitchen.html", "food_drink.html"];

  document.querySelectorAll(".categories .item").forEach((item, index) => {
    if (categoryPages[index]) {
      item.addEventListener("click", () => {
        window.location.href = categoryPages[index];
      });
    }
  });

  const viewMoreBtn = document.querySelector(".bu-more button");
  if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", () => {
      const target = document.getElementById("featured-retail");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  }

  // =========================================================================
  // 6. Category Grid / List View Switcher
  // =========================================================================
  const viewBtns = document.querySelectorAll(".view-options .view-btn");
  const productGrid = document.querySelector(".product-grid");
  if (viewBtns.length >= 2 && productGrid) {
    viewBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        viewBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        productGrid.classList.toggle("list-view", idx === 1);
      });
    });
  }

  // =========================================================================
  // 7. Live Search Dropdown
  // =========================================================================
  const searchBox = document.querySelector(".search");
  const searchInput = searchBox ? searchBox.querySelector("input") : null;
  if (searchBox && searchInput) {
    const dropdown = document.createElement("div");
    dropdown.className = "lh-search-dropdown";
    searchBox.appendChild(dropdown);

    const uniqueProducts = [];
    const seenIds = new Set();
    productCards.forEach((card) => {
      const data = extractProductData(card);
      if (!seenIds.has(data.id)) {
        seenIds.add(data.id);
        uniqueProducts.push(data);
      }
    });

    function runSearch() {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove("open");
        return;
      }
      const matches = uniqueProducts
        .filter((p) => p.name.toLowerCase().includes(q))
        .slice(0, 8);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="lh-search-empty">${t.noResults}</div>`;
      } else {
        dropdown.innerHTML = matches
          .map(
            (p, idx) => `
          <div class="lh-search-item" data-search-idx="${idx}">
            <img src="${p.img}" alt="${p.name}" />
            <div class="lh-search-item-info">
              <div class="lh-search-item-title">${p.name}</div>
              <div class="lh-search-item-price">${p.priceText}</div>
            </div>
          </div>
        `,
          )
          .join("");

        dropdown.querySelectorAll(".lh-search-item").forEach((row) => {
          row.addEventListener("click", () => {
            const idx = parseInt(row.dataset.searchIdx, 10);
            dropdown.classList.remove("open");
            openQuickView(matches[idx]);
          });
        });
      }
      dropdown.classList.add("open");
    }

    searchInput.addEventListener("input", runSearch);
    searchInput.addEventListener("focus", runSearch);
    const searchIconBtn = searchBox.querySelector("i.bi-search");
    if (searchIconBtn) searchIconBtn.addEventListener("click", runSearch);

    document.addEventListener("click", (e) => {
      if (!searchBox.contains(e.target)) {
        dropdown.classList.remove("open");
      }
    });
  }

  // =========================================================================
  // 8. Newsletter & Contact Form Feedback + Back-to-Top
  // =========================================================================
  const subscribeBox = document.querySelector(".subscribe");
  if (subscribeBox) {
    const subInput = subscribeBox.querySelector("input");
    const subBtn = subscribeBox.querySelector("button");
    if (subBtn && subInput) {
      subBtn.addEventListener("click", () => {
        const val = subInput.value.trim();
        if (!val || !val.includes("@")) {
          showToast(t.invalidEmail, "bi-exclamation-circle-fill");
          return;
        }
        subInput.value = "";
        showToast(t.subscribed, "bi-envelope-check-fill");
      });
    }
  }

  const contactForm = document.querySelector(".contact-form-card form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.reset();
      showToast(t.contactSent, "bi-send-check-fill");
    });
  }

  const backToTop = document.createElement("button");
  backToTop.className = "lh-back-to-top";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.innerHTML = `<i class="bi bi-arrow-up"></i>`;
  document.body.appendChild(backToTop);

  const navEl = document.querySelector("nav");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      backToTop.classList.toggle("visible", y > 360);
      if (navEl) {
        navEl.classList.toggle("is-scrolled", y > 120);
      }
    },
    { passive: true },
  );
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

window.addEventListener("load", function () {
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
});
