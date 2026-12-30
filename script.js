// ==================================================
// BUNNISIMMIES — NOIR
// ==================================================

"use strict";


// ==================================================
// NAVIGATION
// ==================================================

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    function setMenu(open) {

        navigation.hidden = !open;

        menuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        menuToggle.setAttribute(
            "aria-label",
            open ? "Close navigation" : "Open navigation"
        );

    }

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        setMenu(!isOpen);

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            setMenu(false);
        });

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && !navigation.hidden) {

            setMenu(false);
            menuToggle.focus();

        }

    });

}


// ==================================================
// CHARACTER LOOKBOOK
// ==================================================

const lookbookImage = document.getElementById("lookbook-image");
const thumbnails = document.getElementById("lookbook-thumbnails");
const counter = document.getElementById("photo-counter");
const previousPhoto = document.getElementById("previous-photo");
const nextPhoto = document.getElementById("next-photo");

if (
    lookbookImage &&
    thumbnails &&
    counter &&
    previousPhoto &&
    nextPhoto
) {

    const photos = Array.from(
        { length: 10 },
        (_, index) => `assets/characters/V${index + 1}.png`
    );

    let currentPhoto = 0;


    // DISPLAY SELECTED PHOTO

    function showPhoto(index) {

        currentPhoto =
            (index + photos.length) % photos.length;

        lookbookImage.src = photos[currentPhoto];

        lookbookImage.alt =
            `Nash and Ciel — Editorial photograph ${currentPhoto + 1}`;

        lookbookImage.classList.remove("lookbook-fade");

        void lookbookImage.offsetWidth;

        lookbookImage.classList.add("lookbook-fade");

        const currentNumber =
            String(currentPhoto + 1).padStart(2, "0");

        counter.textContent =
            `${currentNumber} / ${photos.length}`;

        Array.from(thumbnails.children).forEach((button, i) => {

            const selected = i === currentPhoto;

            button.classList.toggle(
                "selected",
                selected
            );

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );

        });

    }


    // GENERATE THUMBNAILS

    const items = document.createDocumentFragment();

    photos.forEach((photo, index) => {

        const button = document.createElement("button");
        const image = document.createElement("img");

        button.type = "button";

        button.setAttribute(
            "aria-label",
            `View photograph ${index + 1}`
        );

        image.src = photo;
        image.alt = "";
        image.loading = "lazy";

        button.appendChild(image);

        button.addEventListener("click", () => {
            showPhoto(index);
        });

        items.appendChild(button);

    });

    thumbnails.replaceChildren(items);


    // PREVIOUS BUTTON

    previousPhoto.addEventListener("click", () => {

        showPhoto(currentPhoto - 1);

    });


    // NEXT BUTTON

    nextPhoto.addEventListener("click", () => {

        showPhoto(currentPhoto + 1);

    });


    // INITIAL PHOTOGRAPH

    showPhoto(0);

}


// ==================================================
// AUTOMATIC COPYRIGHT YEAR
// ==================================================

const copyrightYear = document.getElementById("year");

if (copyrightYear) {

    copyrightYear.textContent = new Date().getFullYear();

}

// ==================================================
// BUNNISIMMIES — ANIMATED STARFIELD
// ==================================================

(() => {

    if (document.getElementById("bunni-starfield")) return;

    const canvas = document.createElement("canvas");

    canvas.id = "bunni-starfield";

    canvas.setAttribute("aria-hidden", "true");

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let width;
    let height;
    let stars = [];
    let frame = 0;


    // ==================================================
    // RESIZE STARFIELD
    // ==================================================

    function resize() {

        width = window.innerWidth;
        height = window.innerHeight;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);


        const starCount = Math.min(
            140,
            Math.max(45, Math.floor(width * height / 14000))
        );

        stars = Array.from({

            length: starCount

        }, () => ({

            x: Math.random() * width,

            y: Math.random() * height,

            size: Math.random() * 1.2 + 0.3,

            speed: Math.random() * 0.13 + 0.03,

            opacity: Math.random() * 0.45 + 0.15,

            phase: Math.random() * Math.PI * 2,

            twinkleSpeed: Math.random() * 0.015 + 0.005

        }));

    }


    // ==================================================
    // DRAW STARS
    // ==================================================

    function draw(animate = false) {

        ctx.clearRect(0, 0, width, height);

        stars.forEach(star => {

            if (animate) {

                star.y -= star.speed;

                star.phase += star.twinkleSpeed;

                if (star.y < -5) {

                    star.y = height + 5;

                    star.x = Math.random() * width;

                }

            }

            const twinkle =
                Math.sin(star.phase) * 0.2;

            const opacity = Math.max(
                0.05,
                Math.min(0.9, star.opacity + twinkle)
            );

            ctx.beginPath();

            ctx.arc(
                star.x,
                star.y,
                star.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                "rgba(255, 255, 255, " + opacity + ")";

            ctx.fill();

        });

    }


    // ==================================================
    // ANIMATION LOOP
    // ==================================================

    function animate() {

        draw(true);

        frame = requestAnimationFrame(animate);

    }


    function startStarfield() {

        cancelAnimationFrame(frame);

        resize();

        if (motionPreference.matches) {

            draw(false);

        } else {

            animate();

        }

    }


    window.addEventListener(
        "resize",
        startStarfield
    );

    motionPreference.addEventListener(
        "change",
        startStarfield
    );

    startStarfield();

})();