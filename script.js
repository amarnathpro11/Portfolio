// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links li");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
});

links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

// Navbar Scroll Effect
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(11, 17, 32, 0.95)";
        navbar.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
    } else {
        navbar.style.background = "rgba(11, 17, 32, 0.85)";
        navbar.style.boxShadow = "none";
    }
});

// Scroll Reveal Animation using Intersection Observer
const revealElements = document.querySelectorAll(".project-card, .about-content, .contact-wrapper, .service");

const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, revealOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add("reveal-active");
            revealOnScroll.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease-out";
    revealOnScroll.observe(el);
});

// Add class for CSS transition //
// We inject the style dynamically or we could have put it in CSS.
// Let's add the class logic listener to modify styles directly for simplicity in this script 
// without needing to edit CSS file again just for this state specifically.
// Actually, it's cleaner to handle the 'reveal-active' state in JS essentially by setting styles 
// since I already set the initial state in JS above (bad practice usually, but self-contained here).

document.addEventListener("DOMContentLoaded", () => {
    // Add specific style for the active class if not in CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .reveal-active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        /* Smooth Scroll Padding for fixed header */
        html {
            scroll-padding-top: 80px;
        }
    `;
    document.head.appendChild(style);
});
