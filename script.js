// Portfolio content renderer. Edit your personal content in data.js.
const $ = (selector) => document.querySelector(selector);
const data = portfolioData;

document.title = `${data.name} | Portfolio`;
$("#brand-name").innerHTML = `${escapeHTML(data.name.toUpperCase())}<span class="accent">.</span>`;
$("#hero-name").innerHTML = `${escapeHTML(data.name)}<span class="accent">.</span>`;
$("#hero-title").textContent = data.title;
$("#hero-intro").textContent = data.intro;
$("#profile-monogram").textContent = data.shortName || data.name.split(" ").map(x => x[0]).join("").slice(0, 2);
$("#about-summary").textContent = data.about.summary;
$("#about-details").textContent = data.about.details;
$("#about-quote").textContent = data.about.quote;
$("#contact-email").textContent = `${data.email} ↗`;
$("#contact-email").href = `mailto:${data.email}`;
$("#cv-link").href = data.cvFile || "cv.pdf";
$("#footer-year").textContent = `© ${new Date().getFullYear()}`;

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function renderSocials(target, className = "") {
  $(target).innerHTML = data.social.map(item =>
    `<a class="${className}" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.label)} <span>↗</span></a>`
  ).join("");
}
renderSocials("#hero-socials", "social-link");
renderSocials("#contact-socials", "contact-social");

$("#about-facts").innerHTML = data.facts.map(f =>
  `<div class="fact"><span>${escapeHTML(f.label)}</span><strong>${escapeHTML(f.value)}</strong></div>`
).join("");

$("#education-list").innerHTML = data.education.map(item => `
  <article class="timeline-item reveal"><div class="timeline-date">${escapeHTML(item.period)}</div>
  <div class="timeline-content"><span class="timeline-dot"></span><h3>${escapeHTML(item.qualification)}</h3>
  <h4>${escapeHTML(item.institution)}</h4><p>${escapeHTML(item.description)}</p></div></article>`).join("");

$("#skills-list").innerHTML = data.skills.map(group => `
  <article class="skill-card reveal"><p class="eyebrow">${escapeHTML(group.category)}</p>
  <div class="skill-tags">${group.items.map(skill => `<span>${escapeHTML(skill)}</span>`).join("")}</div></article>`).join("");

$("#projects-list").innerHTML = data.projects.map(project => `
  <article class="project-card reveal"><div class="project-top"><span>${escapeHTML(project.number)}</span><span class="project-arrow">↗</span></div>
  <p class="eyebrow">${escapeHTML(project.type)}</p><h3>${escapeHTML(project.name)}</h3>
  <p class="project-description">${escapeHTML(project.description)}</p>
  <div class="project-tools">${project.tools.map(tool => `<span>${escapeHTML(tool)}</span>`).join("")}</div>
  ${project.link && project.link !== "#" ? `<a class="project-link" href="${escapeHTML(project.link)}" target="_blank" rel="noopener">${escapeHTML(project.linkText || "View project")} ↗</a>` : `<span class="project-link muted-link">${escapeHTML(project.linkText || "Project link coming soon")}</span>`}
  </article>`).join("");

$("#experience-list").innerHTML = data.experience.map(item => `
  <article class="experience-item reveal"><div><p class="eyebrow">${escapeHTML(item.period)}</p><h3>${escapeHTML(item.role)}</h3><h4>${escapeHTML(item.organization)}</h4></div><p>${escapeHTML(item.description)}</p></article>`).join("");

$("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio enquiry from ${form.get("name")}`);
  const body = encodeURIComponent(`Name: ${form.get("name")}\nEmail: ${form.get("email")}\n\n${form.get("message")}`);
  window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
});

const menuToggle = $("#menu-toggle");
const navLinks = $("#nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));