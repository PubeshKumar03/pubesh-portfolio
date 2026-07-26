// ============================================================
// ICONS — small inline SVG set (stroke-based, Lucide-style)
// ============================================================
const ICONS = {
  github: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v1.5A5 5 0 0 1 16 8Z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 6-10 7L2 6"></path></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .6 3a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .3 2 .5 3 .6a2 2 0 0 1 1.7 2Z"></path></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  code: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  layout: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>`,
  server: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="7" rx="1"></rect><rect x="2" y="14" width="20" height="7" rx="1"></rect><line x1="6" y1="6.5" x2="6.01" y2="6.5"></line><line x1="6" y1="17.5" x2="6.01" y2="17.5"></line></svg>`,
  cloud: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.4 2A4 4 0 0 0 6.5 19Z"></path></svg>`,
  cpu: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="15" x2="4" y2="15"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="15" x2="23" y2="15"></line></svg>`,
  external: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
  award: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.5 13.5 17 22l-5-3-5 3 1.5-8.5"></path></svg>`,
};

const SKILL_ICONS = {
  "Programming Languages": ICONS.code,
  "Frontend": ICONS.layout,
  "Backend": ICONS.server,
  "Cloud & DevOps": ICONS.cloud,
  "AI & Prompt Engineering": ICONS.cpu,
};

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

// ============================================================
// RENDER: HERO
// ============================================================
document.getElementById("heroName").innerHTML = `Hi, I'm <span style="color:var(--accent-cyan)">${DATA.name.split(" ")[0]} ${DATA.name.split(" ").slice(1).join(" ")}</span>`;
document.getElementById("heroTitle").textContent = `> ${DATA.title}`;
document.getElementById("heroTagline").textContent = DATA.tagline;

const heroSocials = document.getElementById("heroSocials");
const socialDefs = [
  { key: "github", icon: ICONS.github, url: DATA.github, label: "GitHub" },
  { key: "linkedin", icon: ICONS.linkedin, url: DATA.linkedin, label: "LinkedIn" },
  { key: "mail", icon: ICONS.mail, url: `mailto:${DATA.email}`, label: "Email" },
];
socialDefs.forEach((s) => {
  const href = s.url && s.url.length ? s.url : "#";
  const a = el(`<a class="social-icon" href="${href}" target="${s.key === "mail" ? "_self" : "_blank"}" rel="noopener" aria-label="${s.label}" title="${s.url ? s.label : "Add " + s.label + " URL"}">${s.icon}</a>`);
  heroSocials.appendChild(a);
});

const resumeBtn = document.getElementById("resumeBtn");
if (DATA.resumeFile) {
  resumeBtn.href = DATA.resumeFile;
} else {
  resumeBtn.href = "#";
  resumeBtn.title = "Add resume PDF path";
}

const heroPhoto = document.getElementById("heroPhoto");
if (DATA.photo) {
  heroPhoto.innerHTML = `<img src="${DATA.photo}" alt="${DATA.name}" style="width:100%;height:100%;object-fit:cover;border-radius:16px;">`;
}

// ============================================================
// RENDER: ABOUT
// ============================================================
const aboutSummary = document.getElementById("aboutSummary");
DATA.summary.forEach((p) => aboutSummary.appendChild(el(`<p>${p}</p>`)));

const strengthsList = document.getElementById("strengthsList");
DATA.strengths.forEach((s) => strengthsList.appendChild(el(`<div class="strength-item">${s}</div>`)));

document.getElementById("interestedIn").textContent = DATA.interestedIn;

// ============================================================
// RENDER: SKILLS
// ============================================================
const skillsGrid = document.getElementById("skillsGrid");
DATA.skills.forEach((group) => {
  const icon = SKILL_ICONS[group.category] || ICONS.code;
  const card = el(`
    <div class="skill-card">
      <h4>${icon}${group.category}</h4>
      <div class="skill-tags">
        ${group.items.map((i) => `<span class="skill-tag">${i}</span>`).join("")}
      </div>
    </div>
  `);
  skillsGrid.appendChild(card);
});

// ============================================================
// RENDER: EXPERIENCE
// ============================================================
const timeline = document.getElementById("experienceTimeline");
if (DATA.experience.length === 0) {
  timeline.appendChild(el(`<p class="empty-note">Experience details coming soon.</p>`));
} else {
  DATA.experience.forEach((exp) => {
    const item = el(`
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="exp-card">
          <div class="exp-head">
            <div>
              <div class="exp-title">${exp.title}</div>
              <div class="exp-company">${exp.company}${exp.location ? " · " + exp.location : ""}${exp.type ? " · " + exp.type : ""}</div>
            </div>
            <div class="exp-meta">${exp.start} — ${exp.end}</div>
          </div>
          <ul class="exp-points">
            ${exp.points.map((p) => `<li>${p}</li>`).join("")}
          </ul>
          <div class="exp-tech">
            ${exp.tech.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
          </div>
        </div>
      </div>
    `);
    timeline.appendChild(item);
  });
}

// ============================================================
// RENDER: PROJECTS + FILTERS
// ============================================================
const projectsGrid = document.getElementById("projectsGrid");
const filterBar = document.getElementById("filterBar");
const categories = ["All", ...new Set(DATA.projects.map((p) => p.category))];

function renderProjects(filter) {
  projectsGrid.innerHTML = "";
  const list = filter === "All" ? DATA.projects : DATA.projects.filter((p) => p.category === filter);
  list.forEach((p) => {
    const links = [];
    if (p.github) links.push(`<a href="${p.github}" target="_blank" rel="noopener">${ICONS.github} Code</a>`);
    if (p.demo) links.push(`<a href="${p.demo}" target="_blank" rel="noopener">${ICONS.external} Live demo</a>`);
    const card = el(`
      <div class="project-card">
        <div class="project-thumb"><span>${p.name}</span></div>
        <div class="project-body">
          <div class="project-top">
            <div class="project-name">${p.name}</div>
            <div class="project-cat">${p.category}</div>
          </div>
          <p class="project-desc">${p.description}</p>
          <p class="project-detail"><b>Problem:</b> ${p.problem}</p>
          <p class="project-detail"><b>My role:</b> ${p.contribution}</p>
          ${p.features.length ? `<ul class="project-features">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>` : ""}
          ${p.tech.length ? `<div class="project-tech">${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join("")}</div>` : ""}
          ${links.length ? `<div class="project-links">${links.join("")}</div>` : ""}
        </div>
      </div>
    `);
    projectsGrid.appendChild(card);
  });
}

categories.forEach((cat) => {
  const btn = el(`<button class="filter-btn ${cat === "All" ? "active" : ""}" data-cat="${cat}">${cat}</button>`);
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(cat);
  });
  filterBar.appendChild(btn);
});
renderProjects("All");

// ============================================================
// RENDER: CERTIFICATIONS
// ============================================================
const certGrid = document.getElementById("certGrid");
DATA.certifications.forEach((c) => {
  const missing = [];
  if (!c.issuer) missing.push("issuing organization");
  if (!c.date) missing.push("issue date");
  const card = el(`
    <div class="cert-card">
      <div class="cert-top">
        <div class="cert-icon">${ICONS.award}</div>
        <div>
          <div class="cert-name">${c.name}</div>
          <div class="cert-meta">${c.issuer || "Issuer not yet added"}${c.date ? " · " + c.date : ""}</div>
        </div>
      </div>
      ${c.credentialId ? `<p class="cert-meta">ID: ${c.credentialId}</p>` : ""}
      ${c.skills.length ? `<div class="skill-tags" style="margin-top:10px;">${c.skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}</div>` : ""}
      ${c.verifyUrl ? `<a href="${c.verifyUrl}" target="_blank" rel="noopener" class="btn btn-ghost" style="margin-top:14px;">Verify credential</a>` : (missing.length ? `<p class="cert-placeholder">Add ${missing.join(" and ")} to enable verification link.</p>` : "")}
    </div>
  `);
  certGrid.appendChild(card);
});

// ============================================================
// RENDER: EDUCATION
// ============================================================
const eduList = document.getElementById("eduList");
DATA.education.forEach((e) => {
  const years = [e.start, e.end].filter(Boolean).join(" — ");
  const item = el(`
    <div class="edu-item">
      <div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-inst">${e.institution}${e.location ? " · " + e.location : ""}</div>
      </div>
      <div class="edu-right">
        ${years ? `<div>${years}</div>` : ""}
        ${e.score ? `<div class="edu-score">${e.score}</div>` : ""}
      </div>
    </div>
  `);
  eduList.appendChild(item);
});

// ============================================================
// RENDER: ACHIEVEMENTS (only if present)
// ============================================================
if (DATA.achievements && DATA.achievements.length > 0) {
  const section = document.getElementById("achievements");
  section.style.display = "";
  const list = document.getElementById("achievementsList");
  DATA.achievements.forEach((a) => list.appendChild(el(`<div class="strength-item">${a}</div>`)));
}

// ============================================================
// RENDER: CONTACT INFO
// ============================================================
const contactInfo = document.getElementById("contactInfo");
const contactItems = [
  { icon: ICONS.mail, label: "Email", value: DATA.email, href: `mailto:${DATA.email}` },
  { icon: ICONS.phone, label: "Phone", value: DATA.phone, href: `tel:${DATA.phone.replace(/\s/g, "")}` },
  { icon: ICONS.linkedin, label: "LinkedIn", value: DATA.linkedin || "Add LinkedIn URL", href: DATA.linkedin || "#" },
  { icon: ICONS.github, label: "GitHub", value: DATA.github || "Add GitHub URL", href: DATA.github || "#" },
  { icon: ICONS.pin, label: "Location", value: DATA.location, href: null },
];
contactItems.forEach((c) => {
  if (!c.value) return;
  const inner = c.href
    ? `<a href="${c.href}" target="${c.href.startsWith("http") ? "_blank" : "_self"}" rel="noopener">${c.value}</a>`
    : `<span class="val">${c.value}</span>`;
  contactInfo.appendChild(el(`
    <div class="contact-info-item">
      <div class="ic">${c.icon}</div>
      <div>
        <div class="lbl">${c.label.toUpperCase()}</div>
        ${inner}
      </div>
    </div>
  `));
});

// ============================================================
// RENDER: FOOTER
// ============================================================
document.getElementById("footerBrand").textContent = DATA.name;
document.getElementById("footerTag").textContent = DATA.tagline;
const footerLinks = document.getElementById("footerLinks");
["home", "about", "skills", "experience", "projects", "certifications", "education", "contact"].forEach((s) => {
  footerLinks.appendChild(el(`<a href="#${s}">${s}</a>`));
});
document.getElementById("footerCopy").textContent = `© ${new Date().getFullYear()} ${DATA.name}. All rights reserved.`;

// ============================================================
// THEME TOGGLE
// ============================================================
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const sbMode = document.getElementById("sbMode");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  sbMode.textContent = `mode: ${theme}`;
  localStorage_safeSet(theme);
}
// NOTE: browser localStorage works fine in a normal deployed static site;
// this project just avoids relying on it as the source of truth.
function localStorage_safeSet(theme) {
  try { window.localStorage.setItem("portfolio-theme", theme); } catch (e) { /* ignore */ }
}
function localStorage_safeGet() {
  try { return window.localStorage.getItem("portfolio-theme"); } catch (e) { return null; }
}

const savedTheme = localStorage_safeGet();
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "dark"));

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
});

// ============================================================
// MOBILE MENU
// ============================================================
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  mobileMenu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// ============================================================
// SCROLL SPY + STATUS BAR
// ============================================================
const sections = ["home", "about", "skills", "experience", "projects", "certifications", "education", "contact"];
const sbSection = document.getElementById("sbSection");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle("active", l.dataset.section === id));
        sbSection.textContent = `~/${id}`;
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
);
sections.forEach((id) => {
  const s = document.getElementById(id);
  if (s) observer.observe(s);
});

// ============================================================
// STATUS BAR CLOCK
// ============================================================
const sbClock = document.getElementById("sbClock");
function tick() {
  const now = new Date();
  sbClock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
tick();
setInterval(tick, 1000 * 30);

// ============================================================
// CONTACT FORM VALIDATION (no backend wired up)
// ============================================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("blur", () => field.setAttribute("data-touched", "true"));
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const hp = document.getElementById("cf-hp").value;
  if (hp) return; // honeypot triggered — silently drop

  let valid = true;
  contactForm.querySelectorAll("input[required], textarea[required]").forEach((field) => {
    field.setAttribute("data-touched", "true");
    if (!field.checkValidity()) valid = false;
  });

  if (!valid) {
    formStatus.textContent = "Please fix the highlighted fields before sending.";
    formStatus.className = "form-status show";
    formStatus.style.background = "var(--accent-amber-soft)";
    formStatus.style.color = "var(--accent-amber)";
    return;
  }

  formStatus.textContent = "This form isn't connected to a backend yet — please email me directly at " + DATA.email + " for now.";
  formStatus.className = "form-status show ok";
});
