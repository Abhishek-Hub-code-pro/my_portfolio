const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const modal = document.querySelector("#modal");
const modalContent = document.querySelector("#modal-content");
let lastFocusedElement = null;

const skillGroups = [
  ["PROGRAMMING LANGUAGES", [["Python","Used in academic projects including ResumeXpert and Personal Expense Tracker."],["C#","Listed as a programming language in the technical skills section."],["JavaScript","Used in the ResumeXpert web platform."]]],
  ["WEB TECHNOLOGIES", [["HTML5","Used in the web-based ResumeXpert project."],["CSS3","Used for styling the ResumeXpert web platform."],["React.js","Listed as a web technology in the technical skills section."]]],
  ["FRAMEWORKS", [["Django","Listed as a framework in the technical skills section."]]],
  ["DATABASE", [["MySQL","Used to store and manage resume information in ResumeXpert."],["SQLite","Used for managing expense records in Personal Expense Tracker."]]],
  ["AI / API", [["Groq API","Listed as an AI/API skill in the technical skills section."]]],
  ["CORE CONCEPTS", [["Machine Learning","Listed as a core concept in the technical skills section."],["Data Structures & Algorithms","Listed as a core concept in the technical skills section."],["OOPs","Listed as a core concept in the technical skills section."]]],
  ["TOOLS & METHODOLOGY", [["Git","Used for version control during the software development internship."],["GitHub","Listed as a development tool in the technical skills section."],["VS Code","Listed as a development tool in the technical skills section."],["Agile/Scrum","Used with a 5-member team during the internship."]]]
];

const dashboard = document.querySelector("#skills-dashboard");
skillGroups.forEach(([category, skills]) => {
  const group = document.createElement("article");
  group.className = "skill-category";
  group.innerHTML = `<h3>${category}</h3><div class="skill-tags"></div>`;
  const tags = group.querySelector(".skill-tags");
  skills.forEach(([name, description]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "skill-button";
    button.textContent = name;
    button.dataset.name = name;
    button.dataset.description = description;
    tags.appendChild(button);
  });
  dashboard.appendChild(group);
});

const projectData = {
  resume: {
    title:"ResumeXpert",
    kicker:"Verified Resume Platform",
    description:"A web-based platform developed to help users create, manage, and organize professional resumes.",
    details:["Centralizes personal information, education, skills, and experience.","Uses MySQL to store and manage resume information efficiently."],
    tags:["Python","HTML","CSS","JavaScript","MySQL"]
  },
  expense: {
    title:"Personal Expense Tracker",
    kicker:"Desktop Application",
    description:"A Python-based desktop application for recording and managing daily expenses.",
    details:["Supports adding, updating, deleting, and viewing expense records.","Tracks category-wise expenses and generates monthly summaries.","Uses SQLite to store and manage expense records."],
    tags:["Python","SQLite"]
  }
};

function openModal(content) {
  lastFocusedElement = document.activeElement;
  modalContent.innerHTML = content;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => modal.querySelector(".modal-close").focus());
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll(".skill-button").forEach(button => {
  button.addEventListener("click", () => openModal(`
    <p class="modal-kicker">Technology</p>
    <h2 id="modal-title">${button.dataset.name}</h2>
    <p>${button.dataset.description}</p>
  `));
});

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => {
    const project = projectData[card.dataset.project];
    openModal(`
      <p class="modal-kicker">${project.kicker}</p>
      <h2 id="modal-title">${project.title}</h2>
      <p>${project.description}</p>
      <ul>${project.details.map(detail => `<li>${detail}</li>`).join("")}</ul>
      <div class="modal-tags">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
    `);
  });
  card.addEventListener("mousemove", event => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = `rotateY(${x * 3}deg) rotateX(${y * -3}deg) translateY(-5px)`;
  });
  card.addEventListener("mouseleave", () => { card.style.transform = ""; });
});

modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open"); navToggle.classList.remove("open"); navToggle.setAttribute("aria-expanded","false");
}));

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);
  themeToggle.querySelector(".theme-icon").textContent = isLight ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", isLight ? "#edf8ff" : "#081b33");
}
const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme || (matchMedia("(prefers-color-scheme:light)").matches ? "light" : "dark"));
themeToggle.addEventListener("click", () => {
  const next = document.body.classList.contains("light") ? "dark" : "light";
  document.body.style.transition = "background .55s ease,color .55s ease";
  applyTheme(next);
  localStorage.setItem("portfolio-theme", next);
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  });
}, { threshold:.12 });
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));

const nav = document.querySelector(".nav");
const progress = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");
const sections = [...document.querySelectorAll("main section[id]")];
function handleScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = `${max ? (scrollY / max) * 100 : 0}%`;
  nav.classList.toggle("scrolled", scrollY > 30);
  backToTop.classList.toggle("visible", scrollY > 700);
  const timeline = document.querySelector(".timeline");
  if (timeline) {
    const rect = timeline.getBoundingClientRect();
    const viewportMark = innerHeight * 0.72;
    const traveled = Math.min(Math.max(viewportMark - rect.top, 0), rect.height);
    timeline.querySelector(".timeline-progress").style.transform = `scaleY(${traveled / rect.height})`;
    timeline.querySelectorAll(".timeline-item").forEach(item => {
      item.classList.toggle("active", item.getBoundingClientRect().top < viewportMark);
    });
  }
  let active = "";
  sections.forEach(section => { if (scrollY >= section.offsetTop - 180) active = section.id; });
  navLinks.querySelectorAll("a").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${active}`));
}
addEventListener("scroll", handleScroll, { passive:true });
handleScroll();
backToTop.addEventListener("click", () => scrollTo({ top:0, behavior:"smooth" }));

const roleText = document.querySelector(".role-text");
const roles = ["Python Developer","Software Developer","Computer Science Graduate"];
let roleIndex = 0, characterIndex = roles[0].length, deleting = true;
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    const current = roles[roleIndex];
    if (deleting) {
      characterIndex--;
      roleText.textContent = current.slice(0,characterIndex);
      if (characterIndex === 0) { deleting=false; roleIndex=(roleIndex+1)%roles.length; }
    } else {
      characterIndex++;
      roleText.textContent = roles[roleIndex].slice(0,characterIndex);
      if (characterIndex === roles[roleIndex].length) deleting=true;
    }
  }, 115);
}

document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  document.querySelector(".form-feedback").textContent = "Opening your email application...";
  window.location.href = `mailto:abhikaveti@gmail.com?subject=${subject}&body=${body}`;
});

const heroVisual = document.querySelector(".hero-visual");
heroVisual.addEventListener("mousemove", event => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const rect = heroVisual.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  heroVisual.style.transform = `translate3d(${x * 8}px,${y * 8}px,0)`;
});
heroVisual.addEventListener("mouseleave", () => { heroVisual.style.transform = ""; });

document.querySelector("#year").textContent = new Date().getFullYear();
