/* ==========================================================================
   12:12 — front-end behaviour
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- lazy-load heavy libraries after first interaction ---------- */
  var HEAVY = [
    "https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js",
  ];
  var heavyLoaded = false;

  function loadHeavy() {
    if (heavyLoaded) return;
    heavyLoaded = true;
    HEAVY.forEach(function (src) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      document.head.appendChild(s);
    });
  }

  window.addEventListener("scroll", loadHeavy, { passive: true });
  window.addEventListener("touchstart", loadHeavy, { passive: true });
  window.addEventListener("mousemove", loadHeavy, { passive: true });
  setTimeout(loadHeavy, 1200);

  function waitFor(test, cb, tries) {
    tries = tries || 200;
    if (test()) return cb();
    var n = 0;
    var t = setInterval(function () {
      n++;
      if (test()) {
        clearInterval(t);
        cb();
      } else if (n > tries) {
        clearInterval(t);
      }
    }, 50);
  }

  /* ---------- header ----------------------------------------------------- */
  function initHeader() {
    document.querySelectorAll(".mega-menu").forEach(function (menu) {
      var summary = menu.querySelector(".header__menu-item");
      if (!summary) return;
      summary.addEventListener("click", function (e) {
        e.preventDefault();
        var open = menu.classList.contains("is-open");
        document
          .querySelectorAll(".mega-menu.is-open")
          .forEach(function (m) { m.classList.remove("is-open"); });
        if (!open) menu.classList.add("is-open");
      });
      menu.addEventListener("mouseenter", function () {
        menu.classList.add("is-open");
      });
      menu.addEventListener("mouseleave", function () {
        menu.classList.remove("is-open");
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".mega-menu")) {
        document
          .querySelectorAll(".mega-menu.is-open")
          .forEach(function (m) { m.classList.remove("is-open"); });
      }
    });

    var drawer = document.querySelector("[data-menu-drawer]");
    var openBtn = document.querySelector("[data-menu-open]");
    var closeBtn = document.querySelector("[data-menu-close]");
    if (drawer && openBtn) {
      openBtn.addEventListener("click", function () {
        drawer.classList.add("is-open");
        document.body.style.overflow = "hidden";
      });
    }
    if (drawer && closeBtn) {
      closeBtn.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    }
    document.querySelectorAll("[data-drawer-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sub = btn.parentElement.querySelector(".menu-drawer__sub");
        if (sub) sub.classList.toggle("is-open");
      });
    });
  }

  /* ---------- toast ------------------------------------------------------ */
  var toastEl;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    requestAnimationFrame(function () {
      toastEl.classList.add("is-visible");
    });
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2600);
  }
  window.tt = { toast: toast };

  /* ---------- cart ------------------------------------------------------- */
  var cart = [];

  function money(n) {
    return "$" + n.toFixed(2) + " AUD";
  }

  function renderCart() {
    var list = document.querySelector("[data-cart-items]");
    var totalEl = document.querySelector("[data-cart-total]");
    var countEl = document.querySelector("[data-cart-count]");
    if (!list) return;

    if (!cart.length) {
      list.innerHTML = '<p class="cart-empty">Your cart is empty. Time to fix that.</p>';
    } else {
      list.innerHTML = cart
        .map(function (line, i) {
          return (
            '<div class="cart-line">' +
            '<span class="cart-line__thumb" style="background:' + line.color + '"></span>' +
            "<div><div class=\"cart-line__title\">" + line.title + "</div>" +
            '<div class="cart-line__meta">' + line.meta + " · Qty " + line.qty + "</div></div>" +
            '<button class="ps-modal__qty-btn" data-cart-remove="' + i + '" aria-label="Remove">×</button>' +
            "</div>"
          );
        })
        .join("");
    }

    var total = cart.reduce(function (sum, l) { return sum + l.price * l.qty; }, 0);
    var count = cart.reduce(function (sum, l) { return sum + l.qty; }, 0);
    if (totalEl) totalEl.textContent = money(total);
    if (countEl) countEl.textContent = count;

    list.querySelectorAll("[data-cart-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        cart.splice(parseInt(btn.dataset.cartRemove, 10), 1);
        renderCart();
      });
    });
  }

  function openCart() {
    document.querySelector("[data-cart-drawer]").classList.add("is-open");
    document.querySelector("[data-cart-overlay]").classList.add("is-open");
  }

  function closeCart() {
    document.querySelector("[data-cart-drawer]").classList.remove("is-open");
    document.querySelector("[data-cart-overlay]").classList.remove("is-open");
  }

  function addToCart(line) {
    var existing = cart.filter(function (l) {
      return l.title === line.title && l.meta === line.meta;
    })[0];
    if (existing) existing.qty += line.qty;
    else cart.push(line);
    renderCart();
    toast("Added to cart");
    openCart();
  }

  function initCart() {
    var drawer = document.querySelector("[data-cart-drawer]");
    if (!drawer) return;
    document.querySelectorAll("[data-cart-open]").forEach(function (b) {
      b.addEventListener("click", openCart);
    });
    document.querySelectorAll("[data-cart-close]").forEach(function (b) {
      b.addEventListener("click", closeCart);
    });
    document
      .querySelector("[data-cart-overlay]")
      .addEventListener("click", closeCart);
    renderCart();
  }

  /* ---------- newsletter popup ------------------------------------------- */
  function initPopup() {
    var popup = document.querySelector("[data-popup]");
    if (!popup) return;
    if (sessionStorage.getItem("tt_popup_seen")) return;
    setTimeout(function () {
      popup.classList.add("is-open");
    }, 1500);
    popup.querySelectorAll("[data-popup-close]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        popup.classList.remove("is-open");
        sessionStorage.setItem("tt_popup_seen", "1");
      });
    });
    popup.addEventListener("click", function (e) {
      if (e.target === popup) {
        popup.classList.remove("is-open");
        sessionStorage.setItem("tt_popup_seen", "1");
      }
    });
    var chip = document.querySelector("[data-discount-chip]");
    if (chip) {
      chip.addEventListener("click", function () {
        popup.classList.add("is-open");
      });
    }
  }

  /* ---------- footer newsletter ------------------------------------------ */
  function initNewsletter() {
    document
      .querySelectorAll(".footer__newsletter-form")
      .forEach(function (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var btn = form.querySelector(".footer__subscribe-btn");
          var input = form.querySelector('input[type="email"]');
          btn.textContent = "Subscribing...";
          btn.disabled = true;
          setTimeout(function () {
            toast("Thanks for subscribing.");
            input.value = "";
            btn.textContent = "Subscribed";
          }, 800);
          setTimeout(function () {
            btn.textContent = "Subscribe";
            btn.disabled = false;
          }, 2200);
        });
      });
  }

  /* ---------- physics shapes in the letter grid --------------------------- */
  var SHAPE_COLORS = ["#E37428", "#F9CE03", "#00A86B", "#1493B8", "#D3380D"];
  var SHAPE_TYPES = ["circle", "half"];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function initShapes() {
    var layer = document.querySelector(".products-hero__shapes-layer");
    if (!layer || window.innerWidth <= 991) return;
    var host = layer.parentElement;
    layer.innerHTML = "";

    var Engine = Matter.Engine,
      World = Matter.World,
      Bodies = Matter.Bodies,
      Runner = Matter.Runner;

    var count = parseInt(layer.dataset.shapesCount, 10) || 30;
    var bounds = host.getBoundingClientRect();
    var W = bounds.width;
    var H = bounds.height;
    var engine = Engine.create({ gravity: { x: 0, y: 0.6 } });

    var boundaryLeft = 0;
    var boundaryRight = W * 0.5;
    var boundaryCenter = (boundaryLeft + boundaryRight) / 2;
    var boundaryWidth = boundaryRight - boundaryLeft;

    var ground = Bodies.rectangle(boundaryCenter, H + 25, boundaryWidth * 1.2, 50, { isStatic: true });
    var wallLeft = Bodies.rectangle(boundaryLeft - 25, H / 2, 50, H + 100, { isStatic: true });
    var wallRight = Bodies.rectangle(boundaryRight + 25, H / 2, 50, H + 100, { isStatic: true });
    World.add(engine.world, [ground, wallLeft, wallRight]);

    var shapes = [];
    for (var i = 0; i < count; i++) {
      var type = pick(SHAPE_TYPES);
      var vw = window.innerWidth;
      var size = vw <= 991 ? rand(40, 108) : rand(44, 120);
      var color = SHAPE_COLORS[i % SHAPE_COLORS.length];
      var rotation = Math.floor(rand(0, 4)) * 90;

      var el = document.createElement("div");
      el.className = "ph-shape ph-shape--" + type;
      el.style.cssText =
        "width:" + size + "px;height:" + (type === "half" ? size / 2 : size) +
        "px;background-color:" + color + ";position:absolute;opacity:0.95;transform-origin:center center;";
      layer.appendChild(el);

      var body = Bodies.circle(
        rand(boundaryLeft + size, boundaryRight - size),
        rand(-800, -50),
        size / 2,
        { restitution: 0.5, friction: 0.3, density: 0.002, frictionAir: 0.001 }
      );
      World.add(engine.world, body);
      shapes.push({ el: el, body: body, size: size, rotation: rotation });
    }

    var runner = Runner.create();
    runner.enabled = false;
    Runner.run(runner, engine);

    var started = false;
    function checkStart() {
      if (started) return;
      var pin = document.querySelector(".ps-combined-pin") || host;
      if (pin.getBoundingClientRect().top <= 0) {
        started = true;
        runner.enabled = true;
        window.removeEventListener("scroll", checkStart);
      }
    }
    window.addEventListener("scroll", checkStart, { passive: true });
    checkStart();

    (function sync() {
      for (var i = 0; i < shapes.length; i++) {
        var s = shapes[i];
        var p = s.body.position;
        s.el.style.transform =
          "translate(" + (p.x - s.size / 2) + "px, " + (p.y - s.size / 2) + "px) rotate(" +
          ((s.body.angle * 180) / Math.PI + s.rotation) + "deg)";
      }
      requestAnimationFrame(sync);
    })();

    var mouse = Matter.Mouse.create(layer);
    mouse.pixelRatio = window.devicePixelRatio || 1;
    World.add(
      engine.world,
      Matter.MouseConstraint.create(engine, {
        mouse: mouse,
        constraint: { stiffness: 0.2, render: { visible: false } },
      })
    );
  }

  /* ---------- product slide interactions ---------------------------------- */
  function initSlides(root) {
    root.querySelectorAll(".products-scroll__slide").forEach(function (slide) {
      var toggleBtn = slide.querySelector("[data-ps-toggle]");
      var modal = slide.querySelector("[data-ps-modal]");
      if (!toggleBtn || !modal) return;

      slide.addEventListener("click", function (e) {
        if (window.innerWidth <= 991) return;
        var interactive = e.target.closest(
          "select, input, [data-ps-qty-minus], [data-ps-qty-plus], [data-ps-atc], a"
        );
        if (interactive && modal.contains(interactive)) return;
        e.preventDefault();
        slide.classList.toggle("is-modal-open");
      });

      toggleBtn.addEventListener("click", function (e) {
        if (window.innerWidth > 991) return;
        e.preventDefault();
        e.stopPropagation();
        slide.classList.toggle("is-modal-open");
      });

      var qtyInput = modal.querySelector("[data-ps-qty]");
      var minus = modal.querySelector("[data-ps-qty-minus]");
      var plus = modal.querySelector("[data-ps-qty-plus]");
      if (qtyInput && minus && plus) {
        minus.addEventListener("click", function () {
          var v = parseInt(qtyInput.value, 10) || 1;
          if (v > 1) qtyInput.value = v - 1;
        });
        plus.addEventListener("click", function () {
          var v = parseInt(qtyInput.value, 10) || 1;
          if (v < 99) qtyInput.value = v + 1;
        });
      }

      var form = modal.querySelector("[data-ps-cart-form]");
      if (form) {
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var opts = [];
          modal.querySelectorAll("[data-ps-option]").forEach(function (sel) {
            opts.push(sel.value);
          });
          addToCart({
            title: slide.dataset.title,
            meta: opts.join(" / ") || "Default",
            qty: parseInt(qtyInput ? qtyInput.value : 1, 10) || 1,
            price: parseFloat(slide.dataset.price || "0"),
            color: slide.dataset.color || "#151515",
          });
          slide.classList.remove("is-modal-open");
        });
      }
    });
  }

  /* ---------- pinned horizontal scroll ------------------------------------ */
  function initHorizontalScroll() {
    var section = document.querySelector(".section-products-scroll");
    if (!section || window.innerWidth <= 991) return;
    var wrapper = section.querySelector(".products-scroll");
    var track = wrapper.querySelector(".products-scroll__track");
    var slides = wrapper.querySelectorAll(".products-scroll__slide");
    if (slides.length < 2) return;

    var heroSection = section.previousElementSibling;
    var hasHero = heroSection && heroSection.classList.contains("section-products-hero");

    gsap.registerPlugin(ScrollTrigger);

    var totalSlides = slides.length;
    track.style.width = totalSlides * 50 + "vw";
    wrapper.style.setProperty("--ps-track-width", totalSlides * 50 + "vw");

    var trackWidth = window.innerWidth * 0.5 * totalSlides - (totalSlides - 1) * 2 + 2;

    if (!hasHero) return;

    section.classList.add("ps-combined-mode");
    heroSection.classList.add("ps-combined-hero");

    var heroWidth = window.innerWidth;
    var totalWidth = heroWidth + trackWidth;
    var scrollDistance = totalWidth - window.innerWidth;

    var combinedTrack = document.createElement("div");
    combinedTrack.className = "ps-combined-track";
    combinedTrack.style.cssText =
      "display:flex;width:" + totalWidth + "px;height:100vh;flex-shrink:0;";

    var pinWrapper = document.createElement("div");
    pinWrapper.className = "ps-combined-pin";
    pinWrapper.style.cssText =
      "width:100vw;height:100vh;overflow:hidden;position:relative;z-index:2;";

    var heroInner = heroSection.querySelector(".products-hero");
    var heroPanel = document.createElement("div");
    heroPanel.className = "ps-combined-hero-panel";
    heroPanel.style.cssText =
      "flex:0 0 100vw;width:100vw;height:100vh;position:relative;overflow:hidden;";
    while (heroInner.firstChild) heroPanel.appendChild(heroInner.firstChild);

    section.style.cssText =
      "flex:0 0 auto;width:" + trackWidth + "px;height:100vh;margin:0;position:relative;";
    wrapper.style.height = "100vh";
    wrapper.style.overflow = "visible";
    wrapper.style.width = trackWidth + "px";
    track.style.height = "100vh";
    slides.forEach(function (s) {
      s.style.height = "100vh";
      s.style.aspectRatio = "unset";
    });

    combinedTrack.appendChild(heroPanel);
    combinedTrack.appendChild(section);
    pinWrapper.appendChild(combinedTrack);
    heroSection.parentNode.insertBefore(pinWrapper, heroSection);
    heroSection.style.display = "none";

    var pauseDuration = 0.1;
    var animDuration = 1 - pauseDuration;

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinWrapper,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        start: "top top",
        end: function () {
          return "+=" + scrollDistance / animDuration;
        },
        invalidateOnRefresh: true,
      },
    });

    tl.to(combinedTrack, { x: -scrollDistance, ease: "none", duration: animDuration });
    tl.to(combinedTrack, { x: -scrollDistance, ease: "none", duration: pauseDuration });

    slides.forEach(function (slide) {
      var els = [
        slide.querySelector(".products-scroll__tags"),
        slide.querySelector(".products-scroll__title"),
        slide.querySelector(".products-scroll__image-wrap"),
      ].filter(Boolean);
      gsap.from(els, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: slide,
          containerAnimation: tl,
          start: "left 80%",
          end: "left 30%",
          toggleActions: "play none none reverse",
        },
      });
    });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        ScrollTrigger.refresh();
      }, 250);
    });
  }

  /* ---------- featured product options ------------------------------------ */
  function initFeatured() {
    var section = document.querySelector(".featured-product");
    if (!section) return;

    var img = section.querySelector("[data-fp-product-img]");
    var priceEl = section.querySelector(".featured-product__price");

    section.querySelectorAll("[data-fp-option]").forEach(function (item) {
      item.addEventListener("click", function () {
        var list = item.closest(".featured-product__option-list");
        list.querySelectorAll("[data-fp-option]").forEach(function (li) {
          li.classList.remove("is-active");
          var v = li.querySelector(".featured-product__option-value");
          if (v) v.classList.remove("is-active");
        });
        item.classList.add("is-active");
        var val = item.querySelector(".featured-product__option-value");
        if (val) val.classList.add("is-active");

        var gif = section.querySelector("[data-fp-product-gif]");
        if (item.dataset.img && img) {
          img.src = item.dataset.img;
          if (gif && item.dataset.gif) gif.src = item.dataset.gif;
          img.style.transform = "scale(0.96)";
          setTimeout(function () { img.style.transform = "scale(1)"; }, 180);
        }

        var size = section.querySelector(
          '[data-option-index="0"].is-active .featured-product__size-badge'
        );
        if (size && priceEl) {
          priceEl.textContent = size.textContent === "12" ? "$39.95 AUD" : "$34.95 AUD";
        }
      });
    });

    var atc = section.querySelector("[data-fp-atc]");
    if (atc) {
      atc.addEventListener("click", function () {
        var color = section.querySelector(
          '[data-option-index="1"].is-active .featured-product__option-value'
        );
        var size = section.querySelector(
          '[data-option-index="0"].is-active'
        );
        addToCart({
          title: "Reusable Cup",
          meta:
            (color ? color.textContent.trim() : "Khaki") +
            " / " +
            (size ? size.dataset.optionValue : "8OZ"),
          qty: 1,
          price: parseFloat((priceEl.textContent || "34.95").replace(/[^0-9.]/g, "")),
          color: "#00a86b",
        });
      });
    }

    // mobile dropdown behaviour
    section.querySelectorAll(".featured-product__option-group").forEach(function (group) {
      group.addEventListener("click", function () {
        if (window.innerWidth > 960) return;
        group.classList.toggle("is-open");
      });
    });
  }

  /* ---------- rotating photo cells ---------------------------------------- */
  function initPhotoRotation() {
    document.querySelectorAll("[data-ph-rotate]").forEach(function (cell, cellIndex) {
      var imgs = cell.querySelectorAll(".products-hero__rotate-img");
      if (imgs.length < 2) return;
      var current = 0;
      imgs.forEach(function (im, i) {
        im.style.opacity = i === 0 ? "1" : "0";
      });
      setInterval(function () {
        imgs[current].style.opacity = "0";
        current = (current + 1) % imgs.length;
        imgs[current].style.opacity = "1";
      }, cell.dataset.phRotate === "large" ? 5200 : 4300 + cellIndex * 400);
    });
  }

  /* ---------- reveal on scroll -------------------------------------------- */
  function initReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length) return;
    els.forEach(function (el) {
      el.style.opacity = "0";
      el.style.transform = "translateY(28px)";
      el.style.transition = "opacity .7s ease, transform .7s cubic-bezier(.22,.61,.36,1)";
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          setTimeout(function () {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, i * 80);
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -50px 0px" }
    );
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- boot --------------------------------------------------------- */
  function boot() {
    initHeader();
    initCart();
    initPopup();
    initNewsletter();
    initFeatured();
    initPhotoRotation();
    initReveal();

    var wrapper = document.querySelector(".products-scroll");
    if (wrapper) initSlides(wrapper);
    var bundles = document.querySelector(".bundles");
    if (bundles) initSlides(bundles);

    if (document.querySelector(".section-products-scroll")) {
      waitFor(
        function () {
          return (
            typeof gsap !== "undefined" &&
            typeof ScrollTrigger !== "undefined" &&
            window.innerWidth > 0
          );
        },
        function () {
          initHorizontalScroll();
          waitFor(
            function () {
              return typeof Matter !== "undefined" && Matter.Engine && window.innerWidth > 0;
            },
            function () { initShapes(); }
          );
        }
      );
    } else if (document.querySelector(".products-hero")) {
      waitFor(
        function () {
          return typeof Matter !== "undefined" && Matter.Engine && window.innerWidth > 0;
        },
        function () { initShapes(); }
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

})();
