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

const contactForm = document.querySelector(".contact-form");
const sendButton = contactForm?.querySelector("button");

sendButton?.addEventListener("click", () => {
    alert(
        "The contact form is currently a demo. We will connect it to email later."
    );
});