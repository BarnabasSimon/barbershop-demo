const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
        navToggle.classList.toggle("open");
        navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navToggle.classList.remove("open");
            navLinks.classList.remove("open");
        });
    });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }
});

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            galleryItems.forEach((item) => {
                const itemCategory = item.dataset.category;

                if (selectedCategory === "all" || selectedCategory === itemCategory) {
                    item.classList.remove("hide");
                } else {
                    item.classList.add("hide");
                }
            });
        });
    });
}

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const dateInput = document.getElementById("date");

if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");

    dateInput.min = `${yyyy}-${mm}-${dd}`;
}

if (bookingForm && formMessage) {
    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name");
        const phone = document.getElementById("phone");
        const email = document.getElementById("email");
        const service = document.getElementById("service");
        const date = document.getElementById("date");
        const time = document.getElementById("time");

        const requiredFields = [name, phone, email, service, date, time];
        let isValid = true;

        requiredFields.forEach((field) => {
            if (!field || !field.value.trim()) {
                isValid = false;
                field.style.borderColor = "#ff9b9b";
            } else {
                field.style.borderColor = "";
            }
        });

        if (!isValid) {
            formMessage.textContent = "Kérjük, töltsd ki a kötelező mezőket.";
            formMessage.className = "form-message error";
            return;
        }

        formMessage.textContent = "Köszönjük! A foglalási kérésedet rögzítettük. Hamarosan visszajelzünk.";
        formMessage.className = "form-message success";

        bookingForm.reset();

        if (dateInput) {
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, "0");
            const dd = String(today.getDate()).padStart(2, "0");

            dateInput.min = `${yyyy}-${mm}-${dd}`;
        }
    });
}

const animatedElements = document.querySelectorAll(
    ".service-card, .detailed-service-card, .price-card, .full-price-card, .barber-card, .team-card, .gallery-item, .review-card, .faq-item, .booking-card"
);

if ("IntersectionObserver" in window && animatedElements.length > 0) {
    animatedElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.14
        }
    );

    animatedElements.forEach((element) => {
        revealObserver.observe(element);
    });
}