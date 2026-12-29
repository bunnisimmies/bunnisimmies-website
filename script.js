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