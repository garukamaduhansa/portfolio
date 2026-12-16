document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Auto-update copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 3. Banner image fallback when image file is not added yet
  document.querySelectorAll(".project-banner").forEach((img) => {
    img.addEventListener("error", () => {
      img.style.display = "none";
      if (img.nextElementSibling) {
        img.nextElementSibling.style.display = "flex";
      }
    });
  });
});