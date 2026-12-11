
/* =====================================
   UNIVERSAL PROJECT IMAGE VIEWER
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Find all project images on the current page
    const images = Array.from(
        document.querySelectorAll(
            ".arcteryx-page main img, .magazine-page .magazine-gallery img"
        )
    );

    if (!images.length) return;

    let currentIndex = 0;

    // Reuse an existing lightbox or create one
    let lightbox = document.getElementById("imageLightbox");

    if (!lightbox) {
        lightbox = document.createElement("div");
        lightbox.id = "imageLightbox";
        lightbox.className = "image-lightbox";

        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close image">×</button>
            <button class="lightbox-prev" aria-label="Previous image">←</button>
            <img class="lightbox-image" src="" alt="">
            <button class="lightbox-next" aria-label="Next image">→</button>
            <p class="lightbox-count"></p>
        `;

        document.body.appendChild(lightbox);
    }

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const count = lightbox.querySelector(".lightbox-count");

    const closeButton = lightbox.querySelector(".lightbox-close");
    const previousButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");

    // Open selected image
    function openImage(index) {

        currentIndex = (index + images.length) % images.length;

        lightboxImage.src = images[currentIndex].src;
        lightboxImage.alt = images[currentIndex].alt;

        count.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

        lightbox.classList.add("active", "is-open");
        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    // Close image viewer
    function closeImage() {

        lightbox.classList.remove("active", "is-open");
        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

        document.body.style.overflow = "";
    }

    // Attach click events to every project image
    images.forEach((image, index) => {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", (event) => {
            event.preventDefault();
            openImage(index);
        });

    });

    // Navigation buttons
    closeButton.addEventListener("click", closeImage);

    previousButton.addEventListener("click", () => {
        openImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        openImage(currentIndex + 1);
    });

    // Close by clicking outside the image
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeImage();
        }
    });

    // Keyboard controls
    document.addEventListener("keydown", (event) => {

        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeImage();
        }

        if (event.key === "ArrowLeft") {
            openImage(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            openImage(currentIndex + 1);
        }

    });

});

/* =================================
   HOMEPAGE INTERACTIONS
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. ROLLING MINT PERIOD

    const period = document.querySelector(".name-period");

    if (period) {
        period.addEventListener("pointerenter", () => {
            period.classList.remove("roll");

            void period.offsetWidth;

            period.classList.add("roll");
        });

        period.addEventListener("animationend", () => {
            period.classList.remove("roll");
        });
    }


    // 2. SCROLL REVEAL

    const revealElements = document.querySelectorAll(
        ".project-card, .about-section, .webdev-card"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(element => {
            element.classList.add("revealed");
        });
    }


    // 3. PROJECT IMAGE HOVER

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {
        const image = card.querySelector("img");

        if (!image) return;

        card.addEventListener("pointerenter", () => {
            image.classList.add("image-hover");
        });

        card.addEventListener("pointerleave", () => {
            image.classList.remove("image-hover");
        });
    });


    // 4. VANCOUVER LIVE CLOCK

    const clock = document.querySelector(".vancouver-clock");

    function updateClock() {
        if (!clock) return;

        clock.textContent = new Intl.DateTimeFormat("en-CA", {
            timeZone: "America/Vancouver",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).format(new Date());
    }

    if (clock) {
        updateClock();
        setInterval(updateClock, 1000);
    }

});

document.addEventListener("DOMContentLoaded", () => {

    // COPY EMAIL INTERACTION
    const copyButton = document.getElementById("copyEmail");
    const feedback = document.getElementById("copyFeedback");

    if (copyButton) {
        copyButton.addEventListener("click", async () => {
            const email = "ravenbesharah12@gmail.com";

            try {
                await navigator.clipboard.writeText(email);

                copyButton.innerHTML = 'COPIED! <span>✓</span>';
                feedback.textContent = "Email address copied to clipboard.";

                setTimeout(() => {
                    copyButton.innerHTML = 'COPY EMAIL <span>↗</span>';
                    feedback.textContent = "";
                }, 2500);

            } catch (error) {
                feedback.textContent =
                    "Please copy the email address manually.";
            }
        });
    }

    // SCROLL REVEAL ANIMATIONS
    document.body.classList.add("js-enabled");

    const revealElements = document.querySelectorAll(
        ".contact-copy, .contact-artwork"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // SUBTLE FLOWER INTERACTION
    const artwork = document.querySelector(".contact-artwork");

    if (artwork && window.matchMedia("(hover: hover)").matches) {

        artwork.addEventListener("mousemove", (event) => {
            const bounds = artwork.getBoundingClientRect();

            const x = (event.clientX - bounds.left) / bounds.width;
            const rotation = (x - 0.5) * 4;

            artwork.style.setProperty(
                "--flower-rotation",
                `${rotation}deg`
            );
        });

        artwork.addEventListener("mouseleave", () => {
            artwork.style.setProperty("--flower-rotation", "0deg");
        });
    }

});


