(function () {
  const CONFIG = {
    email: "your.email@example.com",
    typedRoles: ["Frontend Developer", "UI Enthusiast", "Problem Solver", "Open Source Contributor"],
    typingSpeed: 80,
    deletingSpeed: 45,
    pauseDuration: 2000,
  };

  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav__link");
  const sections = document.querySelectorAll("section[id]");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");
  const themeToggle = document.getElementById("theme-toggle");
  const scrollProgress = document.getElementById("scroll-progress");
  const backToTop = document.getElementById("back-to-top");
  const copyEmailBtn = document.getElementById("copy-email");
  const contactEmailEl = document.getElementById("contact-email");
  const toast = document.getElementById("toast");
  const typedEl = document.getElementById("typed-text");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* --- Theme toggle --- */
  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  const savedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(savedTheme || (prefersLight ? "light" : "dark"));

  themeToggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });

  /* --- Scroll progress & back to top --- */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
    updateActiveLink();

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + "%";

    backToTop.hidden = scrollTop < 400;
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* --- Mobile nav --- */
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  function closeMobileNav() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
  });

  function updateActiveLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 80;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      }
    });
  }

  /* --- Typing animation --- */
  if (typedEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeLoop() {
      const currentRole = CONFIG.typedRoles[roleIndex];

      if (isDeleting) {
        typedEl.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedEl.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? CONFIG.deletingSpeed : CONFIG.typingSpeed;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = CONFIG.pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % CONFIG.typedRoles.length;
        delay = 400;
      }

      setTimeout(typeLoop, delay);
    }

    typeLoop();
  } else if (typedEl) {
    typedEl.textContent = CONFIG.typedRoles[0];
  }

  /* --- Scroll reveal --- */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* --- Animated counters --- */
  const statNumbers = document.querySelectorAll(".stats__number");
  const counterObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        const duration = 1500;
        const start = performance.now();

        function animate(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        }

        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(function (el) {
    counterObserver.observe(el);
  });

  /* --- Skill bars --- */
  const skillBars = document.querySelectorAll(".skill-bar__fill");
  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute("data-width");
          entry.target.style.width = width + "%";
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach(function (bar) {
    skillObserver.observe(bar);
  });

  /* --- Project filter --- */
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach(function (b) {
        b.classList.toggle("active", b === btn);
      });

      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* --- Copy email --- */
  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.add("show");

    setTimeout(function () {
      toast.classList.remove("show");
      setTimeout(function () {
        toast.hidden = true;
      }, 350);
    }, 2500);
  }

  if (copyEmailBtn && contactEmailEl) {
    copyEmailBtn.addEventListener("click", function () {
      const email = contactEmailEl.textContent.trim();

      navigator.clipboard.writeText(email).then(function () {
        showToast("Email copied to clipboard!");
      }).catch(function () {
        showToast("Could not copy — select the email manually.");
      });
    });
  }

  /* --- Contact form --- */
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const name = contactForm.name;
    const email = contactForm.email;
    const subject = contactForm.subject;
    const message = contactForm.message;
    let valid = true;

    [name, email, subject, message].forEach(function (field) {
      field.classList.remove("error");
    });

    if (!name.value.trim()) {
      name.classList.add("error");
      valid = false;
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add("error");
      valid = false;
    }

    if (!subject.value.trim()) {
      subject.classList.add("error");
      valid = false;
    }

    if (!message.value.trim()) {
      message.classList.add("error");
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = "Please fill in all fields with valid information.";
      formStatus.classList.add("error");
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.value.trim() + " (from " + name.value.trim() + ")"
    );
    const body = encodeURIComponent(
      "Name: " + name.value.trim() +
      "\nEmail: " + email.value.trim() +
      "\n\n" + message.value.trim()
    );

    window.location.href = "mailto:" + CONFIG.email + "?subject=" + mailSubject + "&body=" + body;

    formStatus.textContent = "Opening your email client… If nothing happens, email me directly.";
    formStatus.classList.add("success");
    contactForm.reset();
  });
})();
