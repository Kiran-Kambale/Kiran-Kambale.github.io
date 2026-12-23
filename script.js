/* Mobile menu, footer year and scroll-reveal. The page stays readable without JavaScript. */
(() => {
  "use strict";

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  /** Open or close the mobile menu and keep its ARIA state in step. */
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Only hide elements for the animation when it can actually run.
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add("visible");
      observer.unobserve(target);
    });
  }); // default threshold: very tall blocks still appear on small screens

  document
    .querySelectorAll(".metrics, .section-heading, .about-statement, .about-detail, .skill-card, .timeline-item, .project-card, .knowledge-panel, .education-card, .contact-inner")
    .forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
})();
