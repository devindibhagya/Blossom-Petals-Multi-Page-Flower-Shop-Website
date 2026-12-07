$(function () {
  // Navbar scroll & Back-to-top button
  $(window).on("scroll", function () {
    const scrollTop = $(this).scrollTop();
    $("#mainNav").toggleClass("scrolled", scrollTop > 50);
    $("#toTop").toggleClass("show", scrollTop > 300);
  });

  $("#toTop").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  // Owl Carousels
  if ($.fn.owlCarousel) {
    $("#news-carousel").owlCarousel({
      loop: true,
      margin: 24,
      nav: false,
      dots: true,
      autoplay: true,
      autoplayTimeout: 4000,
      autoplayHoverPause: true,
      smartSpeed: 700,
      responsive: {
        0: { items: 1 },
        768: { items: 2 },
        1200: { items: 3 }
      }
    });

    $("#testi-carousel").owlCarousel({
      loop: true,
      margin: 24,
      nav: false,
      dots: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      smartSpeed: 700,
      responsive: {
        0: { items: 1 },
        992: { items: 2 }
      }
    });
  }

  // LightGallery Popup Only (prevents inline 1/8 layout bug)
  function initLightGallery() {
    if (typeof lightGallery === "undefined") return;

    document.querySelectorAll(".lightgallery").forEach(function (el) {
      if (el.lgInstance) {
        el.lgInstance.destroy();
      }
      el.lgInstance = lightGallery(el, {
        selector: ".g-item:not(.d-none) a.gal-link",
        plugins: [lgZoom, lgThumbnail],
        speed: 400,
        download: false,
        counter: true
      });
    });
  }

  initLightGallery();

  // Gallery Category Filter
  $("#filters button").on("click", function () {
    $("#filters button").removeClass("active");
    $(this).addClass("active");

    const filter = $(this).data("filter");
    $(".g-item").each(function () {
      const show = filter === "all" || $(this).data("cat") === filter;
      $(this).toggleClass("d-none", !show);
    });

    initLightGallery();
  });

  // Reveal Animation
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach(function (el) {
      observer.observe(el);
    });
  } else {
    $(".reveal").addClass("visible");
  }

  $(".newsletter-form").on("submit", function (e) {
    e.preventDefault();
    alert("Thank you for subscribing to Blossom & Petals!");
    this.reset();
  });

  // Contact Page: Random Code Generator (Canvas), Google reCAPTCHA & Interactive Helpers
  const codeChars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz*$#@&^%";
  const codeCanvas = document.getElementById("randomCodeCanvas");
  const codeCtx = codeCanvas ? codeCanvas.getContext("2d") : null;
  const codeInput = document.getElementById("randomCodeInput");
  const codeError = document.getElementById("randomCodeError");
  const refreshBtn = document.getElementById("refreshCodeBtn");
  const contactForm = document.getElementById("contactForm");
  const recaptchaError = document.getElementById("recaptchaError");
  const formMsg = document.getElementById("formMsg");
  const subjectInput = document.getElementById("subjectInput");
  const messageInput = document.getElementById("messageInput");
  const charCount = document.getElementById("charCount");

  let currentRandomCode = "";

  function generateRandomCode(length = 6) {
    let result = "";
    for (let i = 0; i < length; i++) {
      const idx = Math.floor(Math.random() * codeChars.length);
      result += codeChars.charAt(idx);
    }
    return result;
  }

  function drawCodeOnCanvas(code) {
    if (!codeCanvas || !codeCtx) return;

    const w = codeCanvas.width;
    const h = codeCanvas.height;

    codeCtx.clearRect(0, 0, w, h);

    // Soft rose tint background
    codeCtx.fillStyle = "#fff5f9";
    codeCtx.fillRect(0, 0, w, h);

    // Subtle noise lines so code isn't plain direct text
    for (let i = 0; i < 4; i++) {
      codeCtx.strokeStyle = i % 2 === 0 ? "rgba(214, 51, 132, 0.22)" : "rgba(74, 21, 48, 0.16)";
      codeCtx.lineWidth = 1;
      codeCtx.beginPath();
      codeCtx.moveTo(Math.random() * w, Math.random() * h);
      codeCtx.lineTo(Math.random() * w, Math.random() * h);
      codeCtx.stroke();
    }

    // Draw each character slightly tilted
    const startX = 18;
    const stepX = (w - 30) / code.length;

    for (let i = 0; i < code.length; i++) {
      const ch = code.charAt(i);
      const angle = (Math.random() - 0.5) * 0.35;
      const x = startX + i * stepX;
      const y = h / 2 + 6 + (Math.random() - 0.5) * 4;

      codeCtx.save();
      codeCtx.translate(x, y);
      codeCtx.rotate(angle);
      codeCtx.font = "bold 20px 'Courier New', monospace";
      codeCtx.fillStyle = "#4a1530";
      codeCtx.fillText(ch, -6, 0);
      codeCtx.restore();
    }

    // Subtle noise dots
    for (let i = 0; i < 25; i++) {
      codeCtx.fillStyle = "rgba(214, 51, 132, 0.28)";
      codeCtx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
  }

  function refreshRandomCode(clearInput = true) {
    currentRandomCode = generateRandomCode(6);
    drawCodeOnCanvas(currentRandomCode);
    if (clearInput && codeInput) {
      codeInput.value = "";
    }
    if (codeError) {
      codeError.classList.add("d-none");
      codeError.textContent = "";
    }
  }

  if (codeCanvas || codeInput) {
    refreshRandomCode(true);
  }

  if (refreshBtn) {
    refreshBtn.addEventListener("click", function () {
      refreshRandomCode(true);
    });
  }

  // Interactive quick topic chips
  document.querySelectorAll(".topic-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".topic-chip").forEach(function (c) {
        c.classList.remove("active");
      });
      this.classList.add("active");
      if (subjectInput) {
        subjectInput.value = this.getAttribute("data-topic");
      }
    });
  });

  // Live character counter
  if (messageInput && charCount) {
    function updateCounter() {
      const len = messageInput.value.length;
      charCount.textContent = len + " / 500 characters";
    }
    messageInput.addEventListener("input", updateCounter);
    updateCounter();
  }

  // Interactive one-click copy buttons for contact details
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const textToCopy = this.getAttribute("data-copy");
      const buttonEl = this;

      function showCopiedState() {
        const originalHtml = buttonEl.innerHTML;
        buttonEl.classList.add("copied");
        buttonEl.innerHTML = '<i class="bi bi-check2 me-1"></i>Copied';
        setTimeout(function () {
          buttonEl.classList.remove("copied");
          buttonEl.innerHTML = originalHtml;
        }, 1600);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(textToCopy).then(showCopiedState).catch(function () {
          fallbackCopy(textToCopy);
          showCopiedState();
        });
      } else {
        fallbackCopy(textToCopy);
        showCopiedState();
      }
    });
  });

  function fallbackCopy(text) {
    const tempInput = document.createElement("input");
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  }

  // Form + Random Code + Google reCAPTCHA validation
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      const form = this;
      const enteredCode = codeInput ? codeInput.value.trim() : "";
      const recaptchaResponse = typeof grecaptcha !== "undefined" ? grecaptcha.getResponse() : "";

      if (!form.checkValidity()) {
        if (formMsg) formMsg.classList.add("d-none");
        form.classList.add("was-validated");
        return;
      }

      if (enteredCode !== currentRandomCode) {
        if (formMsg) formMsg.classList.add("d-none");
        if (codeError) {
          codeError.textContent = "Invalid security code! A new code has been generated.";
          codeError.classList.remove("d-none");
        }
        refreshRandomCode(true);
        return;
      }

      if (codeError) {
        codeError.classList.add("d-none");
      }

      if (!recaptchaResponse || recaptchaResponse.length === 0) {
        if (formMsg) formMsg.classList.add("d-none");
        if (recaptchaError) recaptchaError.classList.remove("d-none");
        return;
      }

      if (recaptchaError) recaptchaError.classList.add("d-none");
      form.classList.remove("was-validated");
      if (formMsg) formMsg.classList.remove("d-none");
      form.reset();
      document.querySelectorAll(".topic-chip").forEach(function (c) {
        c.classList.remove("active");
      });
      if (charCount) {
        charCount.textContent = "0 / 500 characters";
      }
      if (typeof grecaptcha !== "undefined") {
        grecaptcha.reset();
      }
      refreshRandomCode(true);
    });
  }
});