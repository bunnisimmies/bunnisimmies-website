// ==================================================
// AKANOVA — COLLECTION ARCHIVE
// ==================================================

"use strict";

const collections = {

    // ==================================================
    // COLLECTION 001 — THE DEBUT
    // ==================================================

    "debut": {

        title: "The Debut",

        edition: "Collection 001.",

        tagline:
            "An introduction to everyday luxury | 6 original meshes",

        description:
            "Six objects. One signature. Our debut collection brings together six signature pieces, each thoughtfully designed in a timeless noir colourway.",

        patreon:
            "https://www.patreon.com/bunnisimmies/posts/akanova-debut-179532337",

        products: [

            {
                name: "THE VOYAGER",
                type: "Signature Duffle Bag",
                image: "THE VOYAGER.png",
                description:
                    "Quilted textures, polished hardware and the signature AKANOVA charm. An elegant companion for every journey."
            },

            {
                name: "THE AXIS",
                type: "Convertible Laptop",
                image: "THE AXIS.png",
                description:
                    "A refined interpretation of modern technology, combining a minimal silhouette with a sophisticated noir finish."
            },

            {
                name: "THE RESONANCE",
                type: "Wireless Headphones",
                image: "THE RESONANCE.png",
                description:
                    "Architectural lines and metallic details bring understated luxury to everyday listening."
            },

            {
                name: "THE HALO",
                type: "Signature Phone Case",
                image: "THE HALO.png",
                description:
                    "A carefully detailed phone case featuring signature branding, a card pocket and the iconic AKANOVA charm."
            },

            {
                name: "THE ARC",
                type: "Handheld Gaming Console",
                image: "THE ARC.png",
                description:
                    "A contemporary handheld console presented in signature luxury packaging."
            },

            {
                name: "THE ORBIT",
                type: "Signature Tumbler",
                image: "THE ORBIT.png",
                description:
                    "An everyday essential reimagined in timeless noir, finished with polished metallic accents."
            }

        ]

    },


    // ==================================================
    // COLLECTION 002 — THE ROYAL GAMBIT
    // ==================================================

    "royal-gambit": {

        title: "The Royal Gambit",

        edition: "Collection 002.",

        tagline:
            "An ode to royalty and refinement | 6 original meshes",

        description:
            "An exploration of strategy, tradition and timeless refinement. Six carefully designed pieces, brought together through a sophisticated palette of noir, ivory and gold-toned accents.",

        patreon:
        "https://www.patreon.com/bunnisimmies/posts/akanova-royal-179710896",

        products: [

            {
                name: "THE GAMBIT",
                type: "Luxury Chess Set",
                image: "THE GAMBIT.png",
                description:
                    "A statement chess set celebrating the elegance of strategy through sculptural pieces and refined contrasting finishes."
            },

            {
                name: "THE TREASURY",
                type: "Luxury Chess Case",
                image: "THE TREASURY.png",
                description:
                    "A beautifully presented collection of chess pieces, housed within an elegant signature display case."
            },

            {
                name: "THE CHRONOS",
                type: "Dual Dial Chess Clock",
                image: "THE CHRONOS.png",
                description:
                    "Two dials, one pursuit. A refined interpretation of the traditional chess clock."
            },

            {
                name: "THE DYNASTY",
                type: "Playing Card Set",
                image: "THE DYNASTY.png",
                description:
                    "Signature playing cards in contrasting noir and ivory, presented in a luxurious collector's case."
            },

            {
                name: "THE LEGACY",
                type: "Luxury Domino Set",
                image: "THE LEGACY.png",
                description:
                    "A classic pastime reimagined through minimalist design and thoughtful presentation."
            },

            {
                name: "THE ETERNITY",
                type: "Signature Hourglass",
                image: "THE ETERNITY.png",
                description:
                    "A sculptural expression of time, framed by elegant lines and contrasting metallic details."
            }

        ]

    },


    // ==================================================
    // FOUNDERS EDITION — THE GENESIS
    // ==================================================

    "genesis": {

        title: "The Genesis",

        edition: "Founders Edition — G01.",

        tagline:
            "Simspace × Saturn | Where imagination takes form.",

        description:
            "Designed by Nash Kwon-Akana. Engineered by Ciel Kwon-Akana. Created for Ollie Kwon-Akana. A special collaboration that celebrates imagination, innovation and the possibilities of creation.",

        patreon:
        "https://www.patreon.com/bunnisimmies/posts/akanova-genesis-179712468",

        note:
            "The Genesis is particularly special to me. I've always dreamed of owning a 3D printer, but with other commitments in my life, I've never quite had enough to spare for one. Creating The Genesis allowed me to imagine what my dream 3D printer would look like. If I ever have the opportunity to own one, I would love for it to look exactly like the one I designed.",

        products: [

            {
                name: "THE GENESIS",
                type: "Founders Edition 3D Printer",
                image: "THE GENESIS.png",
                description:
                    "A futuristic decorative 3D printer featuring signature Simspace × Saturn branding, a sculptural Saturn-inspired centerpiece and intricate technological details. A creation dedicated to the limitless possibilities of imagination."
            }

        ]

    }

};


// ==================================================
// PAGE ELEMENTS
// ==================================================

const home =
    document.getElementById("akanova-home");

const detail =
    document.getElementById("collection-detail");

const detailTitle =
    document.getElementById("detail-title");

const detailEdition =
    document.getElementById("detail-edition");

const detailTagline =
    document.getElementById("detail-tagline");

const detailDescription =
    document.getElementById("detail-description");

const productGrid =
    document.getElementById("product-grid");

const collectionNote =
    document.getElementById("collection-note");

const noteText =
    document.getElementById("collection-note-text");

const patreonLink =
    document.getElementById("collection-patreon");


// ==================================================
// CREATE PRODUCT CARD
// ==================================================

function createProduct(product) {

    const card = document.createElement("article");
    card.className = "product-card";

    const imageWrapper = document.createElement("div");
    imageWrapper.className = "product-image";

    const image = document.createElement("img");

    image.src =
        "assets/products/" + product.image;

    image.alt =
        product.name + " — " + product.type;

    image.loading = "lazy";

    imageWrapper.appendChild(image);

    const information = document.createElement("div");
    information.className = "product-information";

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const type = document.createElement("p");
    type.className = "product-type";
    type.textContent = product.type;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    information.append(name, type, description);

    card.append(imageWrapper, information);

    return card;

}


// ==================================================
// DISPLAY COLLECTION
// ==================================================

function showCollection(key) {

    const collection = collections[key];

    if (!collection) return;

    home.hidden = true;
    detail.hidden = false;

    detailTitle.textContent = collection.title;
    detailEdition.textContent = collection.edition;
    detailTagline.textContent = collection.tagline;
    detailDescription.textContent = collection.description;

    patreonLink.href = collection.patreon;

    productGrid.replaceChildren();

    productGrid.classList.toggle(
        "single-product",
        collection.products.length === 1
    );

    collection.products.forEach(product => {

        productGrid.appendChild(
            createProduct(product)
        );

    });

    collectionNote.hidden = !collection.note;

    noteText.textContent =
        collection.note || "";

    document.title =
        collection.title + " — AKANOVA.";

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}


// ==================================================
// DISPLAY MAIN PAGE
// ==================================================

function showHome(hash) {

    detail.hidden = true;
    home.hidden = false;

    document.title = "AKANOVA. — Bunnisimmies";

    if (hash === "collections") {

        requestAnimationFrame(() => {

            document
                .getElementById("collections")
                .scrollIntoView();

        });

    }

}


// ==================================================
// COLLECTION NAVIGATION
// ==================================================

function handleNavigation() {

    const hash =
        window.location.hash.substring(1);

    if (
        Object.prototype.hasOwnProperty.call(
            collections,
            hash
        )
    ) {

        showCollection(hash);

    } else {

        showHome(hash);

    }

}

window.addEventListener(
    "hashchange",
    handleNavigation
);


// INITIALIZE PAGE

handleNavigation();