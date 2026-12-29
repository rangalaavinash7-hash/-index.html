// Update these values to add your real profile links.
const profileLinks = {
  github: "#",
  linkedin: "https://www.linkedin.com/feed/"
};

// Keep project URLs here for easy maintenance.
const projectLinks = {
  chocolate: "https://chocolate-nine-zeta.vercel.app/",
  canteen: "https://source-6nlqh1rjh-avi-f696.vercel.app/checkout",
  campusdash: null,
  shopfinder: null,
  quizbank: null
};

const projects = [
  {
    title: "Chocolate & Ice Cream Management System",
    description: "A web-based chocolate and ice cream application designed to provide an attractive and user-friendly shopping experience through modern web technologies.",
    image: "images/chocolate-icecream.png",
    technologies: [],
    link: projectLinks.chocolate
  },
  {
    title: "Smart Canteen Management System",
    description: "A smart web-based canteen management application designed to simplify food ordering, improve order management, and enhance the overall canteen experience using frontend and backend technologies.",
    image: "images/smartcanteen.png",
    technologies: [],
    link: projectLinks.canteen
  },
  {
    title: "CampusDash – Smart Campus Management System",
    description: "Developed a full-stack campus management application to streamline college operations, including student attendance, timetable management, fee structure, and academic results.",
    image: "images/campusdash.png",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    link: projectLinks.campusdash
  },
  {
    title: "ShopFinder – AI Search Anywhere",
    description: "Developed a smart product discovery and comparison web application that enables users to search products, filter by price, sort results, and explore multiple shopping platforms.",
    image: "images/shopfinder.png",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
    link: projectLinks.shopfinder
  },
  {
    title: "Quiz Bank Application",
    description: "Developed a web-based quiz application to manage question banks, conduct online quizzes, and evaluate student performance.",
    image: "images/quizbank.png",
    technologies: [],
    link: projectLinks.quizbank
  }
];

const projectsGrid = document.getElementById("projects-grid");
projectsGrid.innerHTML = projects.map((project) => `
  <article class="project-card glass-card reveal">
    <div class="project-image">
      <img src="${project.image}" alt="${project.title} preview" loading="lazy" width="900" height="600">
    </div>
    <div class="project-body">
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-stack">
        ${project.technologies.map((technology) => `<span>${technology}</span>`).join("")}
      </div>
      <div class="project-actions">
        ${project.link
          ? `<a class="btn btn-primary" href="${project.link}" target="_blank" rel="noopener">View Live Project</a>`
          : `<span class="btn btn-disabled" aria-label="Project details coming soon">Project Details – Coming Soon</span>`}
      </div>
    </div>
  </article>
`).join("");

function applyProfileLinks() {
  ["github", "linkedin"].forEach((network) => {
    document.querySelectorAll(`[data-social="${network}"]`).forEach((link) => {
      link.href = profileLinks[network];
      if (profileLinks[network] === "#") {
        link.addEventListener("click", (event) => event.preventDefault());
      }
    });
  });
  document.getElementById("hero-github").href = profileLinks.github;
  document.getElementById("hero-linkedin").href = profileLinks.linkedin;
  if (profileLinks.github === "#") document.getElementById("hero-github").addEventListener("click", (event) => event.preventDefault());
  if (profileLinks.linkedin === "#") document.getElementById("hero-linkedin").addEventListener("click", (event) => event.preventDefault());
}
applyProfileLinks();

const navbar = document.getElementById("navbar");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = [...document.querySelectorAll(".nav-link")];

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  document.body.classList.toggle("menu-open", open);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

sections.forEach((section) => observer.observe(section));

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  document.getElementById("back-to-top").classList.toggle("visible", window.scrollY > 600);
}, { passive: true });

const revealObserver = new IntersectionObserver((entries, revealInstance) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealInstance.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const typingText = document.getElementById("typing-text");
const typingRoles = ["Software Developer", "Java Developer", "Full-Stack Developer", "Web Application Developer"];
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {
  const role = typingRoles[roleIndex];
  typingText.textContent = deleting ? role.slice(0, characterIndex--) : role.slice(0, characterIndex++);
  if (!deleting && characterIndex > role.length) {
    deleting = true;
    setTimeout(typeRole, 1200);
  } else if (deleting && characterIndex < 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % typingRoles.length;
    setTimeout(typeRole, 300);
  } else {
    setTimeout(typeRole, deleting ? 45 : 75);
  }
}
typeRole();

document.getElementById("back-to-top").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  let valid = true;
  fields.forEach((field) => {
    const invalid = !field.value.trim() || (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
    field.classList.toggle("invalid", invalid);
    if (invalid) valid = false;
  });
  if (!valid) {
    formStatus.textContent = "Please complete all fields with a valid email address.";
    formStatus.className = "form-status error";
    return;
  }
  formStatus.textContent = "Thank you! Your message is validated. This demo is not connected to an email service.";
  formStatus.className = "form-status success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});
