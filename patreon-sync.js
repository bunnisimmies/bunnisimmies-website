// ==================================================
// BUNNISIMMIES × AKANOVA
// AUTOMATIC PATREON UPDATES
// ==================================================

"use strict";

(async function () {

    const collectionSection =
        document.getElementById("collections");

    const akanovaHome =
        document.getElementById("akanova-home");

    const isAkanova = Boolean(akanovaHome);


    // EXISTING COLLECTIONS

    const existingCollections = new Set([
        "179532337",
        "179710896",
        "179712468"
    ]);


    // FORMAT PUBLICATION DATE

    function formatDate(date) {

        return new Date(date).toLocaleDateString(
            "en-GB",
            {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Singapore"
            }
        );

    }


    // CREATE EDITORIAL LINK

    function createPostLink(post) {

        const link = document.createElement("a");

        link.className = "patreon-post-link";
        link.href = post.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const information =
            document.createElement("div");

        const title =
            document.createElement("span");

        title.className = "patreon-post-title";
        title.textContent = post.title;

        const date =
            document.createElement("small");

        date.className = "patreon-post-date";

        date.textContent =
            formatDate(post.published_at);

        const arrow =
            document.createElement("span");

        arrow.className = "patreon-post-arrow";
        arrow.textContent = "↗";
        arrow.setAttribute("aria-hidden", "true");

        information.append(title, date);
        link.append(information, arrow);

        return link;

    }


    // LOAD PATREON DATA

    try {

        const response = await fetch(
            "data/patreon-posts.json",
            { cache: "no-cache" }
        );

        if (!response.ok) return;

        const data = await response.json();

        const posts = data.posts || [];

        const akanovaPosts = posts.filter(
            post => post.akanova
        );


        // ==================================================
        // LATEST PATREON POST
        // ==================================================

        const latest = isAkanova
            ? akanovaPosts[0]
            : posts[0];

        if (latest && collectionSection) {

            const section =
                document.createElement("section");

            section.className =
                "section patreon-latest";

            section.id = "patreon-latest";

            const label =
                document.createElement("div");

            label.className = "section-label";
            label.textContent = "LATEST ON PATREON";

            const heading =
                document.createElement("h2");

            heading.textContent = "The ";

            const emphasis =
                document.createElement("em");

            emphasis.textContent = "latest.";

            heading.appendChild(emphasis);

            section.append(
                label,
                heading,
                createPostLink(latest)
            );

            const target = isAkanova
                ? (
                    document.querySelector(
                        ".featured-release"
                    )
                    || collectionSection
                )
                : (
                    document.getElementById(
                        "memberships"
                    )
                    || collectionSection
                );

            target.before(section);

        }


        // ==================================================
        // AUTOMATIC AKANOVA COLLECTION ARCHIVE
        // ==================================================

        const newReleases = akanovaPosts.filter(
            post => !existingCollections.has(
                String(post.id)
            )
        );

        if (
            collectionSection
            && newReleases.length
        ) {

            const archive =
                document.createElement("div");

            archive.className = "patreon-archive";

            const heading =
                document.createElement("div");

            heading.className = "section-label";
            heading.textContent = "MORE AKANOVA RELEASES";

            archive.appendChild(heading);

            newReleases.forEach(post => {

                archive.appendChild(
                    createPostLink(post)
                );

            });

            const grid =
                collectionSection.querySelector(
                    ".collection-grid"
                );

            if (grid) {
                grid.after(archive);
            } else {
                collectionSection.appendChild(archive);
            }

        }

    } catch (error) {

        console.info(
            "Patreon feed is not available yet."
        );

    }

})();