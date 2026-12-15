/**
 * Priyansh Kochar — Portfolio Interactive Scripts
 * Handles navigation dropdowns, mobile drawer, accessible lightbox, and contact helpers.
 */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Navigation: Mobile Hamburger & Projects Dropdown
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const dropdownItem = document.querySelector("[data-dropdown-item]");
  const dropdownBtn = document.querySelector("[data-dropdown-toggle]");

  function setMobileMenu(open) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  function setDropdown(open) {
    if (!dropdownItem || !dropdownBtn) return;
    dropdownItem.classList.toggle("is-open", open);
    dropdownBtn.setAttribute("aria-expanded", String(open));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.contains("is-open");
      setMobileMenu(!isOpen);
    });
  }

  if (dropdownBtn && dropdownItem) {
    dropdownBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      const isOpen = dropdownItem.classList.contains("is-open");
      setDropdown(!isOpen);
    });
  }

  document.addEventListener("click", function (event) {
    if (dropdownItem && !dropdownItem.contains(event.target)) {
      setDropdown(false);
    }
    if (
      navMenu &&
      navToggle &&
      navMenu.classList.contains("is-open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setMobileMenu(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setDropdown(false);
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     2. Interactive Lightbox (Certificates, Poster & Chart Previews)
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("media-lightbox");

  if (lightbox) {
    const lightboxImg = lightbox.querySelector("[data-lightbox-img]");
    const lightboxPdfFrame = lightbox.querySelector("[data-lightbox-pdf-frame]");
    const lightboxMissingPanel = lightbox.querySelector("[data-lightbox-missing-panel]");
    const lightboxMissingText = lightbox.querySelector("[data-lightbox-missing-text]");
    const lightboxMissingCode = lightbox.querySelector("[data-lightbox-missing-code]");
    const lightboxTitle = lightbox.querySelector("[data-lightbox-title]");
    const lightboxSub = lightbox.querySelector("[data-lightbox-subtitle]");
    const lightboxPdfLink = lightbox.querySelector("[data-lightbox-pdf]");
    const closeBtn = lightbox.querySelector("[data-lightbox-close]");
    const triggers = document.querySelectorAll("[data-lightbox-trigger], [data-lightbox-src]");
    let lastTrigger = null;

    function resetMediaViews() {
      if (lightboxImg) {
        lightboxImg.hidden = true;
        lightboxImg.removeAttribute("src");
        lightboxImg.alt = "";
      }
      if (lightboxPdfFrame) {
        lightboxPdfFrame.hidden = true;
        lightboxPdfFrame.removeAttribute("src");
      }
      if (lightboxMissingPanel) {
        lightboxMissingPanel.hidden = true;
      }
    }

    function openLightbox(trigger) {
      lastTrigger = trigger;
      const src = trigger.getAttribute("data-lightbox-src");
      const mediaType = trigger.getAttribute("data-lightbox-type") || "image";
      const title = trigger.getAttribute("data-lightbox-title") || "Preview";
      const subtitle = trigger.getAttribute("data-lightbox-subtitle") || "";
      const alt = trigger.getAttribute("data-lightbox-alt") || title;
      const pdfUrl = trigger.getAttribute("data-lightbox-pdf");
      const missingMsg = trigger.getAttribute("data-lightbox-missing");
      const verificationCode = trigger.getAttribute("data-lightbox-verification");

      resetMediaViews();

      lightboxTitle.textContent = title;
      lightboxSub.textContent = subtitle;

      if (missingMsg && lightboxMissingPanel) {
        if (lightboxMissingText) {
          lightboxMissingText.textContent = missingMsg;
        }
        if (lightboxMissingCode) {
          if (verificationCode) {
            lightboxMissingCode.textContent = "Verification Code: " + verificationCode;
            lightboxMissingCode.hidden = false;
          } else {
            lightboxMissingCode.textContent = "";
            lightboxMissingCode.hidden = true;
          }
        }
        lightboxMissingPanel.hidden = false;
      } else if (mediaType === "pdf" && pdfUrl && lightboxPdfFrame) {
        lightboxPdfFrame.src = pdfUrl;
        lightboxPdfFrame.hidden = false;
      } else if (src && lightboxImg) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxImg.hidden = false;
      }

      if (lightboxPdfLink) {
        if (pdfUrl) {
          lightboxPdfLink.href = pdfUrl;
          lightboxPdfLink.hidden = false;
        } else {
          lightboxPdfLink.hidden = true;
          lightboxPdfLink.removeAttribute("href");
        }
      }

      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      resetMediaViews();
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(trigger);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Contact Page: Copy Email Helper
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.querySelector("[data-copy-email]");
  if (copyEmailBtn) {
    const defaultLabel = copyEmailBtn.querySelector("[data-copy-label]");
    copyEmailBtn.addEventListener("click", function () {
      const email = copyEmailBtn.getAttribute("data-copy-email");
      if (!email || !navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(function () {
        if (defaultLabel) {
          const original = defaultLabel.textContent;
          defaultLabel.textContent = "Email Copied";
          setTimeout(function () {
            defaultLabel.textContent = original;
          }, 2000);
        }
      });
    });
  }
})();
