/**
 * LH Store - Main JavaScript
 * Shared UI interactions: AOS animations, mobile navigation,
 * category filter active state, and scroll-spy.
 */

document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS (Animate On Scroll)
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 900,
      once: false,
      mirror: true,
      easing: "ease-in-out",
      offset: 80,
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
    document.querySelector(".mobile-products-btn");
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
});

window.addEventListener("load", function () {
  if (typeof AOS !== "undefined") {
    AOS.refresh();
  }
});
