/**
 * ============================================================================
 * MAIN PORTFOLIO CONTROLLER (js/main.js)
 * ============================================================================
 * Coordinates:
 *  - Bilingual EN/AR state, RTL/LTR layout & localStorage persistence
 *  - Dynamic rendering of Profile photo, Experience, Training, 2 Projects, 8 Certificates
 *  - Navigation bar scroll state, active section tracking & mobile drawer
 *  - Safe handling for empty placeholder URLs
 *  - Contact Form validation + EmailJS integration
 *  - Reviews & Feedback: star rating, background Google Form submit, approved reviews
 * ============================================================================
 */

(function () {
  const LANG_STORAGE_KEY = "nada_portfolio_lang";
  let currentLang = "en";
  let selectedRating = 0;
  let toastTimeoutId = null;

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function getTranslation(keyPath) {
    const dict = PORTFOLIO_TRANSLATIONS[currentLang] || PORTFOLIO_TRANSLATIONS.en;
    return keyPath.split(".").reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : null;
    }, dict);
  }

  function getLocalizedValue(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.en || "";
  }

  function isValidUrl(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function showToast(message) {
    const toast = document.getElementById("portfolio-toast");
    if (!toast || !message) return;

    toast.textContent = message;
    toast.classList.add("is-visible");
    toast.setAttribute("aria-hidden", "false");

    if (toastTimeoutId) {
      window.clearTimeout(toastTimeoutId);
    }
    toastTimeoutId = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }, 3600);
  }

  function createSvgIcon(type) {
    const icons = {
      image:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
      award:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
      external:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
      github:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    };
    return icons[type] || "";
  }

  function createPlaceholderBlock(iconType, labelText) {
    const wrap = document.createElement("div");
    wrap.className = "media-placeholder";
    wrap.innerHTML = createSvgIcon(iconType);

    const span = document.createElement("span");
    span.textContent = labelText;
    wrap.appendChild(span);
    return wrap;
  }

  function configureLinkButton(anchorEl, url, emptyMessage, openNewTab) {
    if (isValidUrl(url)) {
      anchorEl.href = url.trim();
      anchorEl.classList.remove("is-placeholder-link");
      anchorEl.removeAttribute("aria-disabled");
      if (openNewTab) {
        anchorEl.target = "_blank";
        anchorEl.rel = "noopener noreferrer";
      }
      anchorEl.onclick = null;
    } else {
      anchorEl.href = "#";
      anchorEl.classList.add("is-placeholder-link");
      anchorEl.setAttribute("aria-disabled", "true");
      anchorEl.removeAttribute("target");
      anchorEl.removeAttribute("rel");
      anchorEl.onclick = function (e) {
        e.preventDefault();
        showToast(emptyMessage);
      };
    }
  }

  /* --------------------------------------------------------------------------
     0. CERTIFICATE IMAGE VIEWER (LIGHTBOX)
     -------------------------------------------------------------------------- */
  let lightboxEl = null;
  let lightboxLastFocus = null;

  function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "cert-lightbox";
    lightboxEl.hidden = true;
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.innerHTML =
      '<div class="cert-lightbox-backdrop" data-close="1"></div>' +
      '<figure class="cert-lightbox-body">' +
      '<button type="button" class="cert-lightbox-close" data-close="1">&times;</button>' +
      '<img class="cert-lightbox-img" alt="">' +
      '<figcaption class="cert-lightbox-caption"></figcaption>' +
      "</figure>";
    lightboxEl.addEventListener("click", function (e) {
      if (e.target.getAttribute("data-close")) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightboxEl && !lightboxEl.hidden) closeLightbox();
    });
    document.body.appendChild(lightboxEl);
    return lightboxEl;
  }

  function openLightbox(src, caption) {
    const box = ensureLightbox();
    const img = box.querySelector(".cert-lightbox-img");
    img.src = src;
    img.alt = caption || "";
    box.querySelector(".cert-lightbox-caption").textContent = caption || "";
    const closeBtn = box.querySelector(".cert-lightbox-close");
    closeBtn.setAttribute("aria-label", getTranslation("certificates.closeViewer") || "Close");
    box.setAttribute("aria-label", caption || "");
    lightboxLastFocus = document.activeElement;
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lightboxLastFocus && lightboxLastFocus.focus) lightboxLastFocus.focus();
  }

  /* --------------------------------------------------------------------------
     1. DYNAMIC CONTENT RENDERERS (FROM PORTFOLIO_CONFIG)
     -------------------------------------------------------------------------- */
  function renderHeroProfileImage() {
    const mediaBox = document.getElementById("hero-profile-media");
    const placeholder = document.getElementById("hero-profile-placeholder");
    if (!mediaBox || !placeholder) return;

    const existingImg = mediaBox.querySelector("img.profile-img");
    if (existingImg) existingImg.remove();

    const imgPath = PORTFOLIO_CONFIG.profile.imagePath;
    if (isValidUrl(imgPath)) {
      const img = document.createElement("img");
      img.src = imgPath.trim();
      img.alt = getLocalizedValue(PORTFOLIO_CONFIG.profile.name);
      img.className = "profile-img";
      img.addEventListener("error", function () {
        img.remove();
        placeholder.hidden = false;
      });
      placeholder.hidden = true;
      mediaBox.appendChild(img);
    } else {
      placeholder.hidden = false;
    }
  }

  function createOrgLogoElement(logoPath, orgName) {
    const box = document.createElement("div");
    box.className = "org-logo-box";

    if (isValidUrl(logoPath)) {
      const img = document.createElement("img");
      img.src = logoPath.trim();
      img.alt = orgName;
      img.loading = "lazy";
      img.addEventListener("error", function () {
        box.textContent = getInitials(orgName);
      });
      box.appendChild(img);
    } else {
      box.textContent = getInitials(orgName);
    }
    return box;
  }

  function getInitials(text) {
    const match = (text || "").match(/\(([A-Za-z0-9]+)\)/);
    if (match) {
      const inner = match[1];
      return (inner === inner.toUpperCase() ? inner.slice(0, 4) : inner.slice(0, 3)).toUpperCase();
    }
    const words = (text || "").trim().split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return (text || "AI").slice(0, 3).toUpperCase();
  }

  function renderExperienceAndTraining() {
    const expContainer = document.getElementById("experience-list");
    const trainingContainer = document.getElementById("training-list");

    if (expContainer) {
      expContainer.innerHTML = "";
      PORTFOLIO_CONFIG.experience.forEach(function (item, idx) {
        const card = document.createElement("article");
        card.className = "timeline-card glass-card reveal";
        card.setAttribute("data-stagger", String(idx + 1));
        card.setAttribute("data-cursor", "card");

        const header = document.createElement("div");
        header.className = "exp-header";

        const orgWrap = document.createElement("div");
        orgWrap.className = "exp-org-wrap";
        const orgName = getLocalizedValue(item.organization);
        orgWrap.appendChild(createOrgLogoElement(item.logoPath, orgName));

        const titleWrap = document.createElement("div");
        const roleEl = document.createElement("h4");
        roleEl.className = "exp-role";
        roleEl.textContent = getLocalizedValue(item.role);

        const orgEl = document.createElement("p");
        orgEl.className = "exp-org";
        orgEl.textContent = orgName;

        titleWrap.appendChild(roleEl);
        titleWrap.appendChild(orgEl);
        orgWrap.appendChild(titleWrap);

        const dateText = getLocalizedValue(item.date);
        header.appendChild(orgWrap);
        if (isValidUrl(dateText)) {
          const dateBadge = document.createElement("span");
          dateBadge.className = "date-pill";
          dateBadge.textContent = dateText;
          header.appendChild(dateBadge);
        }
        card.appendChild(header);

        const descText = getLocalizedValue(item.description);
        if (isValidUrl(descText)) {
          const descEl = document.createElement("p");
          descEl.className = "exp-description";
          descEl.textContent = descText;
          card.appendChild(descEl);
        }
        expContainer.appendChild(card);
      });
    }

    if (trainingContainer) {
      trainingContainer.innerHTML = "";
      PORTFOLIO_CONFIG.training.forEach(function (item, idx) {
        const card = document.createElement("article");
        card.className = "training-card glass-card reveal";
        card.setAttribute("data-stagger", String(idx + 1));
        card.setAttribute("data-cursor", "card");

        const top = document.createElement("div");
        top.className = "training-top";

        const orgWrap = document.createElement("div");
        orgWrap.className = "exp-org-wrap";
        const orgName = getLocalizedValue(item.organization);
        orgWrap.appendChild(createOrgLogoElement(item.logoPath, orgName));

        const titleWrap = document.createElement("div");
        const progEl = document.createElement("h4");
        progEl.className = "exp-role";
        progEl.textContent = getLocalizedValue(item.program);

        const orgEl = document.createElement("p");
        orgEl.className = "exp-org";
        orgEl.textContent = orgName;

        titleWrap.appendChild(progEl);
        titleWrap.appendChild(orgEl);
        orgWrap.appendChild(titleWrap);

        const dateText = getLocalizedValue(item.date);
        top.appendChild(orgWrap);
        if (isValidUrl(dateText)) {
          const dateBadge = document.createElement("span");
          dateBadge.className = "date-pill";
          dateBadge.textContent = dateText;
          top.appendChild(dateBadge);
        }
        card.appendChild(top);

        const hasImage = isValidUrl(item.certificateImage);
        const hasUrl = isValidUrl(item.certificateUrl);
        if (hasImage || hasUrl) {
          const footer = document.createElement("div");
          footer.className = "training-footer";

          const certBtn = document.createElement(hasImage ? "button" : "a");
          certBtn.className = "btn btn-secondary btn-sm";
          certBtn.setAttribute("data-cursor", "interactive");

          const btnLabel = document.createElement("span");
          btnLabel.textContent = getTranslation("experience.viewCertificate");
          const btnIcon = document.createElement("span");
          btnIcon.className = "btn-icon rtl-flip";
          btnIcon.setAttribute("aria-hidden", "true");
          btnIcon.innerHTML = createSvgIcon("external");
          certBtn.appendChild(btnLabel);
          certBtn.appendChild(btnIcon);

          if (hasImage) {
            certBtn.type = "button";
            const caption = getLocalizedValue(item.program) + " — " + orgName;
            certBtn.addEventListener("click", function () {
              openLightbox(item.certificateImage.trim(), caption);
            });
          } else {
            configureLinkButton(certBtn, item.certificateUrl, "", true);
          }
          footer.appendChild(certBtn);
          card.appendChild(footer);
        }
        trainingContainer.appendChild(card);
      });
    }
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";
    const featuredProjects = PORTFOLIO_CONFIG.projects;

    featuredProjects.forEach(function (project, idx) {
      const card = document.createElement("article");
      card.className = "project-card glass-card reveal";
      card.setAttribute("data-stagger", String(idx + 1));
      card.setAttribute("data-cursor", "card");

      // Media area
      const media = document.createElement("div");
      media.className = "project-media";

      const numBadge = document.createElement("span");
      numBadge.className = "project-number";
      numBadge.textContent = project.number || "0" + (idx + 1);

      if (isValidUrl(project.imagePath)) {
        const img = document.createElement("img");
        img.src = project.imagePath.trim();
        img.alt = getLocalizedValue(project.title);
        img.loading = "lazy";
        if (project.imagePosition === "top") media.classList.add("is-top");
        if (project.imagePosition === "top-left") media.classList.add("is-top-left");
        img.addEventListener("error", function () {
          img.remove();
          media.appendChild(
            createPlaceholderBlock("image", getTranslation("projects.imagePlaceholder"))
          );
        });
        media.appendChild(img);
      } else {
        media.appendChild(
          createPlaceholderBlock("image", getTranslation("projects.imagePlaceholder"))
        );
      }
      media.appendChild(numBadge);

      // Body
      const body = document.createElement("div");
      body.className = "project-body";

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = getLocalizedValue(project.title);
      body.appendChild(title);

      const overviewText = getLocalizedValue(project.overview);
      if (isValidUrl(overviewText)) {
        const overviewEl = document.createElement("p");
        overviewEl.className = "project-overview";
        overviewEl.textContent = overviewText;
        body.appendChild(overviewEl);
      }

      const descText = getLocalizedValue(project.description);
      if (isValidUrl(descText)) {
        const descEl = document.createElement("p");
        descEl.className = "project-desc";
        descEl.textContent = descText;
        body.appendChild(descEl);
      }

      // Technology tags
      const tagsWrap = document.createElement("div");
      tagsWrap.className = "project-tags";
      (project.technologies || []).forEach(function (tech) {
        const pill = document.createElement("span");
        pill.className = "tech-pill";
        pill.textContent = getLocalizedValue(tech);
        tagsWrap.appendChild(pill);
      });
      body.appendChild(tagsWrap);

      // Action buttons
      const actions = document.createElement("div");
      actions.className = "project-actions";

      const viewBtn = document.createElement("a");
      viewBtn.className = "btn btn-primary btn-sm";
      viewBtn.setAttribute("data-cursor", "interactive");
      viewBtn.innerHTML =
        "<span>" +
        getTranslation("projects.viewProject") +
        '</span><span class="btn-icon rtl-flip" aria-hidden="true">' +
        createSvgIcon("external") +
        "</span>";
      configureLinkButton(
        viewBtn,
        project.projectUrl,
        getTranslation("projects.projectUrlEmpty"),
        true
      );

      const githubBtn = document.createElement("a");
      githubBtn.className = "btn btn-secondary btn-sm";
      githubBtn.setAttribute("data-cursor", "interactive");
      githubBtn.innerHTML =
        '<span class="btn-icon" aria-hidden="true">' +
        createSvgIcon("github") +
        "</span><span>" +
        getTranslation("projects.githubBtn") +
        "</span>";
      configureLinkButton(
        githubBtn,
        project.githubUrl,
        getTranslation("projects.githubUrlEmpty"),
        true
      );

      if (isValidUrl(project.projectUrl)) actions.appendChild(viewBtn);
      if (isValidUrl(project.githubUrl)) actions.appendChild(githubBtn);
      if (actions.children.length) body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderCertificates() {
    const grid = document.getElementById("certificates-grid");
    if (!grid) return;

    grid.innerHTML = "";
    const certs = PORTFOLIO_CONFIG.certificates.filter(function (c) {
      return isValidUrl(c.imagePath) || isValidUrl(getLocalizedValue(c.title));
    });

    certs.forEach(function (cert, idx) {
      const card = document.createElement("article");
      card.className = "certificate-card glass-card reveal";
      card.setAttribute("data-stagger", String((idx % 4) + 1));
      card.setAttribute("data-cursor", "card");

      const media = document.createElement("div");
      media.className = "certificate-media";

      const badge = document.createElement("span");
      badge.className = "cert-index-badge";
      badge.textContent = "#" + String(idx + 1).padStart(2, "0");

      const titleText = getLocalizedValue(cert.title);
      const displayTitle = isValidUrl(titleText)
        ? titleText
        : getTranslation("certificates.titlePlaceholder") + " " + String(idx + 1).padStart(2, "0");

      if (isValidUrl(cert.imagePath)) {
        const img = document.createElement("img");
        img.src = cert.imagePath.trim();
        img.alt = displayTitle;
        img.loading = "lazy";
        img.addEventListener("error", function () {
          img.remove();
          media.appendChild(
            createPlaceholderBlock("award", getTranslation("certificates.imagePlaceholder"))
          );
        });
        media.appendChild(img);
        media.classList.add("is-clickable");
        media.setAttribute("role", "button");
        media.setAttribute("tabindex", "0");
        media.setAttribute("aria-label", getTranslation("certificates.viewBtn") + ": " + displayTitle);
        const openThis = function () {
          openLightbox(cert.imagePath.trim(), displayTitle);
        };
        media.addEventListener("click", openThis);
        media.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openThis();
          }
        });
      } else {
        media.appendChild(
          createPlaceholderBlock("award", getTranslation("certificates.imagePlaceholder"))
        );
      }
      media.appendChild(badge);

      const body = document.createElement("div");
      body.className = "certificate-body";

      const titleEl = document.createElement("h3");
      titleEl.className = "certificate-title";
      titleEl.textContent = displayTitle;

      const orgText = getLocalizedValue(cert.organization);
      const orgEl = document.createElement("p");
      orgEl.className = "certificate-org";
      orgEl.textContent = orgText || "";
      orgEl.hidden = !isValidUrl(orgText);

      const dateText = getLocalizedValue(cert.date);
      const dateEl = document.createElement("p");
      dateEl.className = "certificate-date";
      dateEl.textContent = dateText || "";
      dateEl.hidden = !isValidUrl(dateText);

      const actions = document.createElement("div");
      actions.className = "certificate-actions";

      if (isValidUrl(cert.imagePath)) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "btn btn-secondary btn-sm";
        viewBtn.setAttribute("data-cursor", "interactive");
        viewBtn.innerHTML =
          "<span>" +
          getTranslation("certificates.viewBtn") +
          '</span><span class="btn-icon rtl-flip" aria-hidden="true">' +
          createSvgIcon("external") +
          "</span>";
        viewBtn.addEventListener("click", function () {
          openLightbox(cert.imagePath.trim(), displayTitle);
        });
        actions.appendChild(viewBtn);
      }

      if (isValidUrl(cert.url)) {
        const verifyBtn = document.createElement("a");
        verifyBtn.className = "btn btn-secondary btn-sm";
        verifyBtn.setAttribute("data-cursor", "interactive");
        verifyBtn.innerHTML =
          "<span>" +
          getTranslation("certificates.verifyBtn") +
          '</span><span class="btn-icon rtl-flip" aria-hidden="true">' +
          createSvgIcon("external") +
          "</span>";
        configureLinkButton(verifyBtn, cert.url, "", true);
        actions.appendChild(verifyBtn);
      }

      body.appendChild(titleEl);
      body.appendChild(orgEl);
      body.appendChild(dateEl);
      if (actions.children.length) body.appendChild(actions);

      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function syncOptionalSections() {
    const achievements = document.getElementById("achievements");
    const testimonials = document.getElementById("testimonials");
    if (achievements) {
      achievements.hidden = !PORTFOLIO_CONFIG.sections.showAchievements;
    }
    if (testimonials) {
      testimonials.hidden = !PORTFOLIO_CONFIG.sections.showTestimonials;
    }
  }

  function syncContactAndCvLinks() {
    const emailLink = document.getElementById("contact-email-link");
    const emailText = document.getElementById("contact-email-text");
    const whatsappLink = document.getElementById("contact-whatsapp-link");
    const whatsappText = document.getElementById("contact-whatsapp-text");
    const linkedinLink = document.getElementById("contact-linkedin-link");
    const githubLink = document.getElementById("contact-github-link");
    const githubText = document.getElementById("contact-github-text");
    const cvBtn = document.getElementById("download-cv-btn");
    const cvNote = document.getElementById("cv-status-note");

    if (emailLink && emailText) {
      emailLink.href = "mailto:" + PORTFOLIO_CONFIG.contact.email;
      emailText.textContent = PORTFOLIO_CONFIG.contact.email;
    }
    if (whatsappLink && whatsappText) {
      whatsappLink.href = "https://wa.me/" + PORTFOLIO_CONFIG.contact.whatsappNumberIntl;
      whatsappText.textContent = PORTFOLIO_CONFIG.contact.whatsappDisplay;
    }
    if (linkedinLink) {
      linkedinLink.href = PORTFOLIO_CONFIG.contact.linkedinUrl;
    }
    if (githubLink && githubText) {
      const ghUrl = PORTFOLIO_CONFIG.contact.githubUrl;
      githubLink.hidden = !isValidUrl(ghUrl);
      if (isValidUrl(ghUrl)) {
        githubText.textContent = ghUrl.replace(/^https?:\/\//, "");
        configureLinkButton(githubLink, ghUrl, "", true);
      }
    }
    if (cvBtn) {
      const cvUrl = PORTFOLIO_CONFIG.profile.cvUrl;
      const cvBox = cvBtn.closest(".cv-action-box");
      if (cvBox) cvBox.hidden = !isValidUrl(cvUrl);
      configureLinkButton(
        cvBtn,
        cvUrl,
        getTranslation("contact.cvUrlEmpty"),
        true
      );
      if (isValidUrl(cvUrl)) {
        cvBtn.setAttribute("download", "");
        if (cvNote) cvNote.textContent = "";
      } else {
        cvBtn.removeAttribute("download");
        cvBtn.onclick = function (e) {
          e.preventDefault();
          const emptyMsg = getTranslation("contact.cvUrlEmpty");
          if (cvNote) cvNote.textContent = emptyMsg;
          showToast(emptyMsg);
        };
      }
    }
  }

  /* --------------------------------------------------------------------------
     VISITOR REVIEWS (manual list in config + optional approved Google Sheet)
     -------------------------------------------------------------------------- */
  let sheetTestimonials = [];

  function getFeedbackConfig() {
    return PORTFOLIO_CONFIG.feedback || {};
  }

  // Accepts "✓", "yes", "نعم", "true", "1", "x" (any case) as approved
  function isApprovedValue(value) {
    const v = String(value || "").trim().toLowerCase();
    return ["✓", "✔", "✅", "yes", "y", "true", "1", "x", "نعم", "approved", "ok"].indexOf(v) !== -1;
  }

  // Small CSV parser that understands quoted cells, commas and new lines inside quotes
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            cell += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
    if (cell !== "" || row.length) {
      row.push(cell);
      rows.push(row);
    }
    return rows;
  }

  function findColumn(headers, wanted) {
    const target = String(wanted || "").trim().toLowerCase();
    if (!target) return -1;
    let idx = headers.findIndex(function (h) {
      return h.trim().toLowerCase() === target;
    });
    if (idx === -1) {
      idx = headers.findIndex(function (h) {
        return h.trim().toLowerCase().indexOf(target) !== -1;
      });
    }
    return idx;
  }

  function loadSheetTestimonials() {
    const cfg = getFeedbackConfig();
    const url = cfg.approvedReviewsSheetCsvUrl;
    if (!isValidUrl(url) || !window.fetch) return;

    fetch(url.trim(), { cache: "no-store" })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.text();
      })
      .then(function (text) {
        const rows = parseCsv(text).filter(function (r) {
          return r.some(function (c) { return c.trim() !== ""; });
        });
        if (rows.length < 2) return;
        const cols = cfg.sheetColumns || {};
        const headers = rows[0];
        const iName = findColumn(headers, cols.name);
        const iRating = findColumn(headers, cols.rating);
        const iMessage = findColumn(headers, cols.message);
        const iApproved = findColumn(headers, cols.approved);
        const iDate = findColumn(headers, cols.date);
        // Without an approval column nothing is shown, so nothing appears unchecked
        if (iApproved === -1 || iMessage === -1) return;

        sheetTestimonials = rows.slice(1)
          .filter(function (r) { return isApprovedValue(r[iApproved]); })
          .map(function (r) {
            return {
              name: iName !== -1 ? r[iName] : "",
              rating: iRating !== -1 ? parseInt(r[iRating], 10) : 0,
              message: r[iMessage] || "",
              date: iDate !== -1 ? r[iDate] : "",
            };
          })
          .filter(function (t) { return String(t.message).trim() !== ""; })
          .reverse(); // newest first
        renderTestimonials();
      })
      .catch(function () {
        /* Sheet unavailable — keep showing the manual list only */
      });
  }

  function renderTestimonials() {
    const block = document.getElementById("testimonials-block");
    const grid = document.getElementById("testimonials-grid");
    if (!block || !grid) return;

    const cfg = getFeedbackConfig();
    const manual = Array.isArray(cfg.testimonials) ? cfg.testimonials : [];
    const maxShown = Number(cfg.maxReviewsShown) > 0 ? Number(cfg.maxReviewsShown) : 6;
    const all = manual.concat(sheetTestimonials).filter(function (t) {
      return t && getLocalizedValue(t.message).trim() !== "";
    }).slice(0, maxShown);

    grid.innerHTML = "";
    block.hidden = all.length === 0;
    if (!all.length) return;

    all.forEach(function (t) {
      const card = document.createElement("article");
      card.className = "testimonial-card glass-card";

      const rating = Math.max(0, Math.min(5, parseInt(t.rating, 10) || 0));
      if (rating > 0) {
        const stars = document.createElement("div");
        stars.className = "testimonial-stars";
        stars.setAttribute(
          "aria-label",
          getTranslation("reviews.ratingSelected").replace("{n}", String(rating))
        );
        stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
        card.appendChild(stars);
      }

      const msg = document.createElement("p");
      msg.className = "testimonial-message";
      msg.setAttribute("dir", "auto");
      msg.textContent = getLocalizedValue(t.message).trim();
      card.appendChild(msg);

      const who = document.createElement("p");
      who.className = "testimonial-author";
      who.setAttribute("dir", "auto");
      const name = getLocalizedValue(t.name).trim();
      who.textContent = "— " + (name || getTranslation("reviews.anonymous"));
      card.appendChild(who);

      grid.appendChild(card);
    });
  }

  /* --------------------------------------------------------------------------
     2. BILINGUAL ENGINE (EN / AR WITH RTL & LOCALSTORAGE)
     -------------------------------------------------------------------------- */
  function getSavedLanguage() {
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === "ar" || stored === "en") {
        return stored;
      }
    } catch (e) {
      /* Ignore storage errors */
    }
    return "en";
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      /* Ignore storage errors */
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "ar" ? "ar" : "en";
    const isArabic = currentLang === "ar";

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.title = getTranslation("meta.title") || document.title;

    // Update static elements
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = getTranslation(key);
      if (val !== null) {
        el.textContent = val;
      }
    });

    // Update input/textarea placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = getTranslation(key);
      if (val !== null) {
        el.setAttribute("placeholder", val);
      }
    });

    // Update language toggle button label & ARIA
    const langBtn = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-label");
    if (langLabel) {
      langLabel.textContent = isArabic ? "EN" : "العربية";
    }
    if (langBtn) {
      const aria = isArabic
        ? getTranslation("a11y.switchToEnglish")
        : getTranslation("a11y.switchToArabic");
      langBtn.setAttribute("aria-label", aria);
      langBtn.setAttribute("title", aria);
    }

    // Update theme toggle ARIA label for current language
    if (window.PortfolioTheme) {
      const activeTheme = document.documentElement.getAttribute("data-theme") || "dark";
      window.PortfolioTheme.updateLabel(activeTheme);
    }

    // Update mobile menu button ARIA label for current language
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (menuBtn) {
      const isOpen = navMenu && navMenu.classList.contains("is-open");
      menuBtn.setAttribute(
        "aria-label",
        isOpen ? getTranslation("a11y.closeMenu") : getTranslation("a11y.openMenu")
      );
    }

    // Update dynamic sections & star rating text
    renderHeroProfileImage();
    renderExperienceAndTraining();
    renderProjects();
    renderCertificates();
    syncContactAndCvLinks();
    renderTestimonials();
    updateRatingText();

    // Re-observe newly rendered .reveal cards
    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.observeReveals();
    }
  }

  function initLanguageSwitcher() {
    const langBtn = document.getElementById("lang-toggle");
    if (!langBtn) return;

    langBtn.addEventListener("click", function () {
      const nextLang = currentLang === "en" ? "ar" : "en";
      saveLanguage(nextLang);
      applyLanguage(nextLang);
    });
  }

  /* --------------------------------------------------------------------------
     3. NAVIGATION BAR, SCROLL ACTIVE STATE & MOBILE MENU
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const navbar = document.getElementById("navbar");
    const navMenu = document.getElementById("nav-menu");
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const backdrop = document.getElementById("nav-backdrop");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function updateNavbarScrolled() {
      if (!navbar) return;
      if (window.scrollY > 24) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    function setMenuOpen(open) {
      if (!navMenu || !menuBtn || !backdrop) return;
      navMenu.classList.toggle("is-open", open);
      menuBtn.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute(
        "aria-label",
        open ? getTranslation("a11y.closeMenu") : getTranslation("a11y.openMenu")
      );
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (menuBtn) {
      menuBtn.addEventListener("click", function () {
        const isOpen = navMenu && navMenu.classList.contains("is-open");
        setMenuOpen(!isOpen);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setMenuOpen(false);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    // Active section tracking
    const sections = navLinks
      .map(function (link) {
        const id = link.getAttribute("data-section");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const activeId = entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("data-section") === activeId);
            });
          });
        },
        {
          rootMargin: "-35% 0px -50% 0px",
          threshold: 0,
        }
      );

      sections.forEach(function (sec) {
        sectionObserver.observe(sec);
      });
    }

    window.addEventListener("scroll", updateNavbarScrolled, { passive: true });
    updateNavbarScrolled();
  }

  /* --------------------------------------------------------------------------
     4. CONTACT FORM VALIDATION & EMAILJS INTEGRATION
     -------------------------------------------------------------------------- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("contact-submit-btn");
    const feedbackBox = document.getElementById("contact-form-feedback");
    if (!form || !submitBtn || !feedbackBox) return;

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");

    let isSubmitting = false;

    function setFieldError(input, errorId, message) {
      const errEl = document.getElementById(errorId);
      if (input) {
        input.classList.toggle("is-invalid", Boolean(message));
      }
      if (errEl) {
        errEl.textContent = message || "";
      }
    }

    function clearFeedback() {
      feedbackBox.className = "form-feedback";
      feedbackBox.textContent = "";
    }

    function showFeedback(type, message) {
      feedbackBox.textContent = message;
      feedbackBox.className = "form-feedback is-visible is-" + type;
    }

    function validateForm() {
      let valid = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (!nameVal) {
        setFieldError(nameInput, "error-contact-name", getTranslation("contact.errNameRequired"));
        valid = false;
      } else {
        setFieldError(nameInput, "error-contact-name", "");
      }

      if (!emailVal) {
        setFieldError(emailInput, "error-contact-email", getTranslation("contact.errEmailRequired"));
        valid = false;
      } else if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, "error-contact-email", getTranslation("contact.errEmailInvalid"));
        valid = false;
      } else {
        setFieldError(emailInput, "error-contact-email", "");
      }

      if (!subjectVal) {
        setFieldError(
          subjectInput,
          "error-contact-subject",
          getTranslation("contact.errSubjectRequired")
        );
        valid = false;
      } else {
        setFieldError(subjectInput, "error-contact-subject", "");
      }

      if (!messageVal) {
        setFieldError(
          messageInput,
          "error-contact-message",
          getTranslation("contact.errMessageRequired")
        );
        valid = false;
      } else {
        setFieldError(messageInput, "error-contact-message", "");
      }

      return valid;
    }

    // Clear inline field error on typing
    [
      [nameInput, "error-contact-name"],
      [emailInput, "error-contact-email"],
      [subjectInput, "error-contact-subject"],
      [messageInput, "error-contact-message"],
    ].forEach(function (pair) {
      if (pair[0]) {
        pair[0].addEventListener("input", function () {
          setFieldError(pair[0], pair[1], "");
        });
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSubmitting) return;

      clearFeedback();
      if (!validateForm()) return;

      const emailCfg = PORTFOLIO_CONFIG.emailjs || {};
      const isConfigured =
        isValidUrl(emailCfg.serviceId) &&
        isValidUrl(emailCfg.templateId) &&
        isValidUrl(emailCfg.publicKey);

      if (!isConfigured || typeof window.emailjs === "undefined") {
        // Fallback: open the visitor's email app with everything pre-filled
        const to = emailCfg.recipientEmail || PORTFOLIO_CONFIG.contact.email;
        const body =
          messageInput.value.trim() +
          "\n\n— " + nameInput.value.trim() + " (" + emailInput.value.trim() + ")";
        window.location.href =
          "mailto:" + to +
          "?subject=" + encodeURIComponent(subjectInput.value.trim()) +
          "&body=" + encodeURIComponent(body);
        showFeedback("info", getTranslation("contact.mailtoOpening"));
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.classList.add("is-loading");
      const btnLabel = submitBtn.querySelector(".btn-label");
      if (btnLabel) btnLabel.textContent = getTranslation("contact.sendingBtn");

      try {
        window.emailjs.init({ publicKey: emailCfg.publicKey.trim() });
      } catch (initErr) {
        /* Older EmailJS init signature fallback */
        window.emailjs.init(emailCfg.publicKey.trim());
      }

      const templateParams = {
        from_name: nameInput.value.trim(),
        from_email: emailInput.value.trim(),
        reply_to: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
        to_email: emailCfg.recipientEmail || PORTFOLIO_CONFIG.contact.email,
      };

      window.emailjs
        .send(emailCfg.serviceId.trim(), emailCfg.templateId.trim(), templateParams)
        .then(function () {
          showFeedback("success", getTranslation("contact.successMsg"));
          form.reset();
        })
        .catch(function () {
          showFeedback("error", getTranslation("contact.errorMsg"));
        })
        .finally(function () {
          isSubmitting = false;
          submitBtn.disabled = false;
          submitBtn.classList.remove("is-loading");
          if (btnLabel) btnLabel.textContent = getTranslation("contact.sendBtn");
        });
    });
  }

  /* --------------------------------------------------------------------------
     5. REVIEWS & FEEDBACK (STAR RATING + GOOGLE FORM INTEGRATION)
     -------------------------------------------------------------------------- */
  function updateRatingText() {
    const ratingText = document.getElementById("rating-selected-text");
    if (!ratingText) return;
    if (selectedRating > 0) {
      ratingText.textContent = getTranslation("reviews.ratingSelected").replace(
        "{n}",
        String(selectedRating)
      );
    } else {
      ratingText.textContent = getTranslation("reviews.noRatingSelected");
    }
  }

  function initFeedbackSection() {
    const form = document.getElementById("feedback-form");
    const starBtns = Array.from(document.querySelectorAll(".star-btn"));
    const ratingError = document.getElementById("error-feedback-rating");
    const statusBox = document.getElementById("feedback-form-status");
    const msgInput = document.getElementById("feedback-message");
    if (!form || !starBtns.length) return;

    function paintStars(activeCount, hoverCount) {
      starBtns.forEach(function (btn) {
        const val = Number(btn.getAttribute("data-rating"));
        btn.classList.toggle("is-active", val <= activeCount);
        btn.classList.toggle("is-hovered", hoverCount > 0 && val <= hoverCount);
        btn.setAttribute("aria-checked", String(val === activeCount));
      });
    }

    starBtns.forEach(function (btn) {
      const val = Number(btn.getAttribute("data-rating"));

      btn.addEventListener("mouseenter", function () {
        paintStars(selectedRating, val);
      });

      btn.addEventListener("mouseleave", function () {
        paintStars(selectedRating, 0);
      });

      btn.addEventListener("click", function () {
        selectedRating = val;
        paintStars(selectedRating, 0);
        updateRatingText();
        if (ratingError) ratingError.textContent = "";
      });

      btn.addEventListener("keydown", function (e) {
        const isRtl = document.documentElement.dir === "rtl";
        const incKey = isRtl ? "ArrowLeft" : "ArrowRight";
        const decKey = isRtl ? "ArrowRight" : "ArrowLeft";
        if (e.key === incKey || e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.min(5, (selectedRating || val) + 1);
          selectedRating = next;
          paintStars(selectedRating, 0);
          updateRatingText();
          starBtns[next - 1].focus();
        } else if (e.key === decKey || e.key === "ArrowDown") {
          e.preventDefault();
          const prev = Math.max(1, (selectedRating || val) - 1);
          selectedRating = prev;
          paintStars(selectedRating, 0);
          updateRatingText();
          starBtns[prev - 1].focus();
        }
      });
    });

    // Character counter for the message box
    const counter = document.getElementById("feedback-char-counter");
    const maxLen = msgInput ? Number(msgInput.getAttribute("maxlength")) || 500 : 500;
    function updateCounter() {
      if (counter && msgInput) counter.textContent = msgInput.value.length + " / " + maxLen;
    }
    if (msgInput) msgInput.addEventListener("input", updateCounter);
    updateCounter();

    const nameInput = document.getElementById("feedback-name");
    const honeypot = document.getElementById("feedback-website");
    const submitBtn = document.getElementById("feedback-submit-btn");
    const pageLoadedAt = Date.now();
    const COOLDOWN_KEY = "portfolio_feedback_sent_at";
    const COOLDOWN_MS = 10 * 60 * 1000; // 10 minutes between submissions
    let isSending = false;

    function showStatus(type, message) {
      if (!statusBox) return;
      statusBox.textContent = message;
      statusBox.className = "form-feedback is-visible is-" + type;
    }

    function readLastSent() {
      try {
        return Number(window.localStorage.getItem(COOLDOWN_KEY)) || 0;
      } catch (err) {
        return 0;
      }
    }

    function markSent() {
      try {
        window.localStorage.setItem(COOLDOWN_KEY, String(Date.now()));
      } catch (err) {
        /* Storage unavailable — skip the cooldown */
      }
    }

    function resetForm() {
      form.reset();
      selectedRating = 0;
      paintStars(0, 0);
      updateRatingText();
      updateCounter();
    }

    function setSending(state) {
      isSending = state;
      if (!submitBtn) return;
      submitBtn.disabled = state;
      submitBtn.classList.toggle("is-loading", state);
      const label = submitBtn.querySelector("span");
      if (label) {
        label.textContent = getTranslation(state ? "reviews.sending" : "reviews.submitBtn");
      }
    }

    // "…/viewform?usp=…" → "…/formResponse" (needed to submit in the background)
    function toFormResponseUrl(formUrl) {
      try {
        const u = new URL(formUrl.trim());
        if (u.hostname !== "docs.google.com" || u.pathname.indexOf("/forms/") === -1) return "";
        u.pathname = u.pathname.replace(/\/(viewform|edit|formResponse)\/?$/, "") + "/formResponse";
        u.search = "";
        u.hash = "";
        return u.toString();
      } catch (err) {
        return "";
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (isSending) return;

      if (selectedRating < 1) {
        if (ratingError) {
          ratingError.textContent = getTranslation("reviews.errRatingRequired");
        }
        return;
      }

      const message = msgInput ? msgInput.value.trim() : "";
      const visitorName = nameInput ? nameInput.value.trim() : "";

      // Spam trap filled in, or submitted within 3 seconds of opening the page:
      // act as if it worked, but send nothing.
      if ((honeypot && honeypot.value.trim() !== "") || Date.now() - pageLoadedAt < 3000) {
        resetForm();
        showStatus("success", getTranslation("reviews.thanks"));
        return;
      }

      if (Date.now() - readLastSent() < COOLDOWN_MS) {
        showStatus("info", getTranslation("reviews.cooldown"));
        return;
      }

      const feedbackCfg = getFeedbackConfig();
      const formUrl = feedbackCfg.googleFormUrl;
      const entries = feedbackCfg.googleFormEntryIds || {};

      // 1) Nothing configured yet → fall back to the visitor's email app
      if (!isValidUrl(formUrl)) {
        const stars = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);
        const body =
          (visitorName ? "Name: " + visitorName + "\n" : "") +
          "Rating: " + selectedRating + "/5 " + stars +
          (message ? "\n\n" + message : "");
        window.location.href =
          "mailto:" + PORTFOLIO_CONFIG.contact.email +
          "?subject=" + encodeURIComponent("Portfolio feedback (" + selectedRating + "/5)") +
          "&body=" + encodeURIComponent(body);
        showStatus("info", getTranslation("reviews.mailtoOpening"));
        return;
      }

      const responseUrl = toFormResponseUrl(formUrl);
      const canSendDirectly = responseUrl && isValidUrl(entries.rating) && window.fetch;

      // 2) Form link set but entry IDs missing (or a forms.gle short link) →
      //    open the form in a new tab, pre-filled where possible
      if (!canSendDirectly) {
        let targetUrl = formUrl.trim();
        try {
          const parsed = new URL(targetUrl);
          if (isValidUrl(entries.rating)) parsed.searchParams.set(entries.rating.trim(), String(selectedRating));
          if (isValidUrl(entries.message) && message) parsed.searchParams.set(entries.message.trim(), message);
          if (isValidUrl(entries.name) && visitorName) parsed.searchParams.set(entries.name.trim(), visitorName);
          targetUrl = parsed.toString();
        } catch (urlErr) {
          /* Keep raw configured URL if URL parsing fails */
        }
        showStatus("info", getTranslation("reviews.googleFormOpening"));
        window.open(targetUrl, "_blank", "noopener,noreferrer");
        return;
      }

      // 3) Full setup → send straight to Google Forms without leaving the page
      const data = new URLSearchParams();
      data.append(entries.rating.trim(), String(selectedRating));
      if (isValidUrl(entries.message) && message) data.append(entries.message.trim(), message);
      if (isValidUrl(entries.name) && visitorName) data.append(entries.name.trim(), visitorName);

      setSending(true);
      showStatus("info", getTranslation("reviews.sending"));

      // Google Forms does not allow reading the reply (no-cors), so a finished
      // request counts as sent; only a network failure counts as an error.
      fetch(responseUrl, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          markSent();
          resetForm();
          showStatus("success", getTranslation("reviews.thanks"));
        })
        .catch(function () {
          showStatus("error", getTranslation("reviews.sendError"));
        })
        .then(function () {
          setSending(false);
        });
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    syncOptionalSections();

    if (window.PortfolioTheme) {
      window.PortfolioTheme.init();
    }

    const savedLang = getSavedLanguage();
    applyLanguage(savedLang);
    initLanguageSwitcher();
    initNavigation();
    initContactForm();
    initFeedbackSection();
    loadSheetTestimonials();

    if (window.PortfolioAnimations) {
      window.PortfolioAnimations.init();
    }
  });
})();
