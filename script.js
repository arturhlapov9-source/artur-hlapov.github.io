const animatedElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

animatedElements.forEach((element) => {
    observer.observe(element);
});

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const navigationLinks = document.querySelectorAll(
    '.nav a, .header-button, .primary-button, .secondary-button, .logo, .footer-logo'
);

navigationLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (!targetSection) {
            return;
        }

        event.preventDefault();

        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

const contactForm = document.querySelector(".contact-form");
const sendButton = contactForm?.querySelector("button");

sendButton?.addEventListener("click", () => {
    const nameInput = contactForm.querySelector('input[type="text"]');
    const emailInput = contactForm.querySelector('input[type="email"]');
    const projectInput = contactForm.querySelector("textarea");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const project = projectInput.value.trim();

    if (!name || !email || !project) {
        alert("Please complete all fields before sending your request.");
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    sendButton.textContent = "Request Sent";
    sendButton.disabled = true;

    alert(
        "Thank you! This form is currently a demo. We will connect it to email later."
    );

    contactForm.reset();

    setTimeout(() => {
        sendButton.textContent = "Send Request";
        sendButton.disabled = false;
    }, 2000);
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const productCards = document.querySelectorAll(".product-card");
const serviceCards = document.querySelectorAll(".service-card");

[...productCards, ...serviceCards].forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        const rectangle = card.getBoundingClientRect();

        const mouseX = event.clientX - rectangle.left;
        const mouseY = event.clientY - rectangle.top;

        const rotateY = ((mouseX / rectangle.width) - 0.5) * 4;
        const rotateX = ((mouseY / rectangle.height) - 0.5) * -4;

        card.style.transform =
            `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});