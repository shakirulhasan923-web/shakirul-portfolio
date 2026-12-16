const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});
// Dark and Light Mode
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const isLightMode = document.body.classList.contains("light-mode");

        themeToggle.textContent = isLightMode ? "🌙" : "☀️";

        themeToggle.setAttribute(
            "aria-label",
            isLightMode ? "Switch to dark mode" : "Switch to light mode"
        );

        localStorage.setItem("theme", isLightMode ? "light" : "dark");
    });

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .education-card, .skill-card, .project-card, .contact-details > p"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

/* Typing Animation */
const typingText = document.querySelector(".typing-text");

if (typingText) {
    const text = "Hi, I am Shakirul";
    let index = 0;

    function typeEffect() {
        if (index < text.length) {
            typingText.textContent += text.charAt(index);
            index++;
            setTimeout(typeEffect, 120);
        }
    }

    typeEffect();
}
