/* =========================================
   YABSIRA DANIEL — PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   SELECT WEBSITE ELEMENTS
========================================= */

const menuButton = document.querySelector(".menu-toggle");

const nav = document.querySelector(".nav-links");

const siteHeader = document.querySelector(".site-header");

const navLinks = [
    ...document.querySelectorAll('.nav-links a[href^="#"]')
];

const sections = [
    ...document.querySelectorAll("main section[id]")
];


/* =========================================
   MOBILE NAVIGATION
========================================= */

function setMenu(isOpen) {

    if (!menuButton || !nav) {
        return;
    }

    nav.classList.toggle("open", isOpen);

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuButton.textContent = isOpen ? "×" : "☰";

}


if (menuButton && nav) {

    // Open and close the mobile navigation

    menuButton.addEventListener("click", () => {

        const isOpen = nav.classList.contains("open");

        setMenu(!isOpen);

    });


    // Close navigation after selecting a section

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            setMenu(false);

        });

    });


    // Close navigation when clicking outside the header

    document.addEventListener("click", (event) => {

        if (!nav.classList.contains("open")) {
            return;
        }

        if (
            !nav.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {

            setMenu(false);

        }

    });


    // Close navigation using the Escape key

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            nav.classList.contains("open")
        ) {

            setMenu(false);

            menuButton.focus();

        }

    });


    // Reset mobile navigation when returning to desktop

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {

            setMenu(false);

        }

    });

}


/* =========================================
   ACTIVE NAVIGATION HIGHLIGHT
========================================= */

function updateActiveNavigation() {

    if (!sections.length) {
        return;
    }

    const headerHeight = siteHeader
        ? siteHeader.offsetHeight
        : 0;

    const offset = headerHeight + 35;

    let activeSection = sections[0];


    // Determine the current visible section

    sections.forEach((section) => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop <= offset) {

            activeSection = section;

        }

    });


    // Highlight Contact when reaching the bottom

    const pageBottom =
        window.scrollY + window.innerHeight;

    const documentHeight =
        document.documentElement.scrollHeight;

    if (pageBottom >= documentHeight - 5) {

        activeSection = sections[sections.length - 1];

    }


    // Update navigation links

    navLinks.forEach((link) => {

        const isActive =
            link.getAttribute("href") ===
            `#${activeSection.id}`;

        link.classList.toggle(
            "active",
            isActive
        );

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


/* =========================================
   OPTIMIZED SCROLL HANDLING
========================================= */

let scrollScheduled = false;

window.addEventListener(

    "scroll",

    () => {

        if (!scrollScheduled) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                scrollScheduled = false;

            });

            scrollScheduled = true;

        }

    },

    {
        passive: true
    }

);


/* =========================================
   WINDOW RESIZE
========================================= */

window.addEventListener("resize", () => {

    updateActiveNavigation();

});


/* =========================================
   INITIAL NAVIGATION STATE
========================================= */

updateActiveNavigation();

window.addEventListener("load", () => {

    updateActiveNavigation();

});


/* =========================================
   SMOOTH SCROLLING
========================================= */

// Smooth scrolling is handled by style.css.
//
// This preserves native browser navigation,
// URL fragments, and accessibility preferences.
//
// CSS:
// html {
//     scroll-behavior: smooth;
//     scroll-padding-top: 85px;
// }