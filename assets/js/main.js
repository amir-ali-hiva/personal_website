(() => {
  "use strict";

  const header = document.querySelector("#header");
  const headerToggleButton = document.querySelector(".header-toggle");

  const toggleHeader = () => {
    if (!header || !headerToggleButton) return;
    header.classList.toggle("header-show");
    headerToggleButton.classList.toggle("bi-list");
    headerToggleButton.classList.toggle("bi-x");
  };

  headerToggleButton?.addEventListener("click", toggleHeader);

  document.querySelectorAll("#navmenu a").forEach((link) => {
    link.addEventListener("click", () => {
      if (header?.classList.contains("header-show")) toggleHeader();
    });
  });

  const preloader = document.querySelector("#preloader");
  if (preloader) {
    window.addEventListener("load", () => preloader.remove());
  }

  const scrollTop = document.querySelector("#scroll-top");
  const updateScrollTop = () => {
    scrollTop?.classList.toggle("active", window.scrollY > 100);
  };

  scrollTop?.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("load", updateScrollTop);
  document.addEventListener("scroll", updateScrollTop, { passive: true });

  window.addEventListener("load", () => {
    if (window.AOS) {
      AOS.init({
        duration: 650,
        easing: "ease-in-out",
        once: true,
        mirror: false
      });
    }

    if (window.GLightbox) {
      GLightbox({
        selector: ".glightbox",
        touchNavigation: true,
        loop: true
      });
    }
  });

  const typedElement = document.querySelector(".typed");
  if (typedElement && window.Typed) {
    const strings = typedElement.dataset.typedItems
      .split(",")
      .map((item) => item.trim());

    new Typed(".typed", {
      strings,
      loop: true,
      typeSpeed: 70,
      backSpeed: 35,
      backDelay: 1900
    });
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll("#navmenu a")];

  const updateActiveNavigation = () => {
    const position = window.scrollY + 180;
    let activeId = sections[0]?.id;

    sections.forEach((section) => {
      if (position >= section.offsetTop) activeId = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${activeId}`);
    });
  };

  window.addEventListener("load", updateActiveNavigation);
  document.addEventListener("scroll", updateActiveNavigation, { passive: true });

  const year = document.querySelector("#current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
