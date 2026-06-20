// ================================
// TYPING ANIMATION
// ================================

const words = [
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "UI Designer",
    "Freelancer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.querySelector(".typing");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 70 : 120);
}

typeEffect();


// ================================
// SCROLL REVEAL ANIMATION
// ================================

const revealElements = document.querySelectorAll(
    ".home, .about, .services, .skills, .projects, .contact"
);

revealElements.forEach(el => {
    el.classList.add("reveal");
});

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// ================================
// ACTIVE NAVBAR LINK
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (
            pageYOffset >= sectionTop - 200
        ) {
            currentSection =
                section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {
            link.classList.add("active");
        }
    });

});


// ================================
// SKILL BAR ANIMATION
// ================================

const skillBars =
    document.querySelectorAll(".bar span");

let skillAnimated = false;

function animateSkills() {

    const skillsSection =
        document.querySelector(".skills");

    if (!skillsSection) return;

    const sectionTop =
        skillsSection.getBoundingClientRect().top;

    if (
        sectionTop < window.innerHeight - 100 &&
        !skillAnimated
    ) {

        skillBars.forEach(bar => {

            const finalWidth =
                bar.style.width;

            bar.style.width = "0";

            setTimeout(() => {

                bar.style.transition =
                    "width 2s ease";

                bar.style.width =
                    finalWidth;

            }, 200);

        });

        skillAnimated = true;
    }
}

window.addEventListener(
    "scroll",
    animateSkills
);

window.addEventListener(
    "load",
    animateSkills
);


// ================================
// SERVICE & PROJECT CARD ANIMATION
// ================================

const cards = document.querySelectorAll(
    ".service-box, .project-card"
);

cards.forEach((card, index) => {

    card.style.opacity = "0";
    card.style.transform =
        "translateY(50px)";

    const observer =
        new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    setTimeout(() => {

                        card.style.opacity = "1";
                        card.style.transform =
                            "translateY(0)";
                        card.style.transition =
                            "0.8s ease";

                    }, index * 150);

                }
            });

        });

    observer.observe(card);

});


// ================================
// HEADER SCROLL EFFECT
// ================================

const header =
    document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(8,27,41,0.95)";

        header.style.backdropFilter =
            "blur(10px)";

    } else {

        header.style.background =
            "#081b29";

    }

});


// ================================
// SMOOTH BUTTON HOVER EFFECT
// ================================

const buttons = document.querySelectorAll(
    ".btn, .btn-box a"
);

buttons.forEach(button => {

    button.addEventListener(
        "mouseenter",
        () => {
            button.style.transform =
                "translateY(-5px)";
        }
    );

    button.addEventListener(
        "mouseleave",
        () => {
            button.style.transform =
                "translateY(0)";
        }
    );

});


// ================================
// PAGE FADE-IN EFFECT
// ================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);

});


// ================================
// CONTACT FORM MESSAGE
// ================================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        alert(
            "Thank you! Your message has been sent."
        );

        form.reset();

    });

}
