
/* =================================
   1. DARK MODE
================================= */

const themeButton = document.getElementById("themeToggle");

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.innerHTML = "☀️ Light Mode";
        } else {
            themeButton.innerHTML = "🌙 Dark Mode";
        }

    });

}


/* =================================
   2. TYPING ANIMATION
================================= */

const typingText = document.getElementById("typingText");

const typingMessage = "Future Web Developer";

let typingIndex = 0;

function typeEffect() {

    if (typingText && typingIndex < typingMessage.length) {

        typingText.textContent += typingMessage.charAt(typingIndex);

        typingIndex++;

        setTimeout(typeEffect, 100);

    }

}

if (typingText) {
    typingText.textContent = "";
    typeEffect();
}


/* =================================
   3. SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {

    revealElements.forEach(function(element) {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/* =================================
   4. ANIMATED SKILL BARS
================================= */

const skillBars = document.querySelectorAll(".progress-fill");

function animateSkillBars() {

    skillBars.forEach(function(bar) {

        const barPosition = bar.getBoundingClientRect().top;

        const screenPosition = window.innerHeight - 100;

        if (barPosition < screenPosition) {

            bar.style.width = bar.getAttribute("data-width");

        }

    });

}

window.addEventListener("scroll", animateSkillBars);

animateSkillBars();


/* =================================
   5. ACTIVE NAVIGATION HIGHLIGHT
================================= */

const sections = document.querySelectorAll("main section, #contact");

const navigationLinks = document.querySelectorAll(".nav-links a");

function activeNavigation() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 200) {

            currentSection = section.getAttribute("id");

        }

    });

    navigationLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", activeNavigation);

activeNavigation();


/* =================================
   6. MOBILE HAMBURGER MENU
================================= */

const menuToggle = document.getElementById("menuToggle");

const mobileNavLinks = document.getElementById("navLinks");

if (menuToggle && mobileNavLinks) {

    // Open and close menu

    menuToggle.addEventListener("click", function() {

        mobileNavLinks.classList.toggle("show-menu");

        const menuIsOpen = mobileNavLinks.classList.contains("show-menu");

        menuToggle.textContent = menuIsOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            menuIsOpen ? "true" : "false"
        );

    });


    // Close menu after clicking a link

    mobileNavLinks.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            mobileNavLinks.classList.remove("show-menu");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


