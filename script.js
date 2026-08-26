const body = document.body;
const glow = document.querySelector(".cursor-glow");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

document.addEventListener("mousemove", e => {
  if (glow) {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }
});

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light");
  themeToggle.textContent = body.classList.contains("light") ? "☀" : "◐";
});

menuToggle?.addEventListener("click", () => nav.classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const projects = {
    phishing: {
        label: "01 / AI SECURITY",
        title: "Explainable Multi-Modal Phishing Detection",
        fullTitle: "An Explainable AI-Based Multi-Modal Detection Framework for URL-Based Phishing, Visual Phishing, Quishing, and Smishing Attacks",
        description: "An explainable multimodal AI framework designed to detect different phishing attacks by combining URL characteristics, website visuals, and email or message content.",
        tech: "Python · Machine Learning · NLP · Computer Vision",
        contribution: "Dataset preparation, feature extraction, model development and integration of multimodal phishing detection components.",
        link: "https://github.com/shamithans"
    },
  plant: {
    label: "02 / COMPUTER VISION",
    title: "Plant Disease Detection",
    description: "An Intelligent System for Plant Disease Detection Using Deep Learning..",
    tech: "Python · TensorFlow · CNN · OpenCV",
    contribution: "Dataset preparation, CNN model training and frontend work.",
    link: "https://github.com/Bhoomika29012/plant-diseases"
  },
  management: {
    label: "03 / DATABASE",
    title: "Project Management System",
    description: "A database-driven project management application designed with a Java Swing interface and MySQL backend.",
    tech: "Java · Swing · MySQL · JDBC",
    contribution: "Database design, Java Swing interface and application integration.",
    link: "https://github.com/shamithans"
  }
};

const modal = document.getElementById("projectModal");
const modalLabel = document.getElementById("modalLabel");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTech = document.getElementById("modalTech");
const modalContribution = document.getElementById("modalContribution");
const modalLink = document.getElementById("modalLink");

document.querySelectorAll(".project-details").forEach(button => {
  button.addEventListener("click", () => {
    const p = projects[button.dataset.project];
    modalLabel.textContent = p.label;
    modalTitle.textContent = p.title;
    modalDescription.textContent = p.description;
    modalTech.textContent = p.tech;
    modalContribution.textContent = p.contribution;
    modalLink.href = p.link;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelector(".modal-close")?.addEventListener("click", closeModal);
document.querySelector(".modal-backdrop")?.addEventListener("click", closeModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});
