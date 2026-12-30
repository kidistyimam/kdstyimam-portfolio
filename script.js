const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector(".nav-links");
const projectsContainer = document.querySelector("#project-list");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

// Load the saved theme.
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

updateThemeButton();

// Switch between dark and light mode.
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");

    updateThemeButton();
});

function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-mode");
    themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
}

// Project details.
const projects = [
    {
        number: "01",
        title: "Personal Portfolio Website",
        description:
            "A personal website introducing myself, my skills, education and projects.",
        technology: "HTML & CSS"
    },
    {
        number: "02",
        title: "Personal Finance Management System",
        description:
            "A software engineering project designed to manage personal income and expenses.",
        technology: "Java"
    }
];

// Create and display a card for each project.
projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = project.number;

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = project.technology;

    card.append(number, title, description, tag);
    projectsContainer.appendChild(card);
});

// Open and close the mobile navigation menu.
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close the menu after a navigation link is selected.
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// Validate the contact form.
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();
    const errors = [];

    if (name.length < 2) {
        errors.push("Please enter your name (at least 2 characters).");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        errors.push("Please enter a valid email address.");
    }

    if (message.length < 10) {
        errors.push("Please enter a message with at least 10 characters.");
    }

    if (errors.length > 0) {
        formMessage.textContent = errors.join(" ");
        formMessage.className = "form-message error";
        formMessage.setAttribute("role", "alert");
        return;
    }

    formMessage.textContent = "Thanks! Your message passed validation.";
    formMessage.className = "form-message success";
    formMessage.setAttribute("role", "status");

    contactForm.reset();
});