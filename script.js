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
        title: "CyberSentinel – Multimodal Phishing Detection",
        fullTitle: "Explainable AI-Based Multi-Modal Detection Framework for URL-Based Phishing, Visual Phishing, Quishing, and Smishing Attacks",
        description: "An intelligent phishing detection framework that identifies URL, visual, QR code, and SMS-based phishing attacks using Machine Learning and explainable AI techniques.",
        tech: "Python · XGBoost · Random Forest · SHAP · Grad-CAM · FastAPI",
        contribution: "Dataset preparation, feature extraction, ML model development, explainable AI implementation, and integration of detection modules.",
        link: "https://github.com/shamithans"
    },

    iot: {
        label: "02 / IOT & MACHINE LEARNING",
        title: "IoT-Based Electrical Fault Detection",
        fullTitle: "IoT-Based Electrical Fault Detection and Wire Health Prediction System",
        description: "An ESP32-based intelligent monitoring system that tracks electrical parameters, detects abnormal conditions, and predicts wire health using Machine Learning for preventive maintenance.",
        tech: "ESP32 · IoT · Machine Learning",
        contribution: "Development of real-time electrical monitoring and integration of Machine Learning techniques for fault detection and wire health prediction.",
        link: "https://github.com/shamithans"
    },

    plant: {
        label: "03 / COMPUTER VISION",
        title: "Plant Disease Detection Using Deep Learning",
        fullTitle: "Plant Disease Detection Using Convolutional Neural Networks (CNN)",
        description: "A CNN-based deep learning system that classifies plant diseases across 38 disease classes and 14 plant species using the PlantVillage dataset.",
        tech: "Python · TensorFlow · CNN · OpenCV",
        contribution: "Dataset preparation, image preprocessing, CNN model training, performance evaluation, and web interface development.",
        link: "https://github.com/Bhoomika29012/plant-diseases"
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
