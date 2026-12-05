import { navArea } from './main.js';

if (!navArea().classList.contains('navMenuTriggered')) navArea().classList.add('navMenuTriggered');  


document.addEventListener("DOMContentLoaded", () => {
    const nav = document.querySelector("#nav-menu");

    if (!nav) return;

    // Every <li> that contains another <ul> is expandable.
    const expandableItems = nav.querySelectorAll("li:has(> ul)");

    expandableItems.forEach((li) => {
        const trigger = li.querySelector(":scope > span");
        const submenu = li.querySelector(":scope > ul");

        if (!trigger || !submenu) return;

        // Start collapsed.
        submenu.hidden = true;

        trigger.setAttribute("role", "button");
        trigger.setAttribute("tabindex", "0");
        trigger.setAttribute("aria-expanded", "false");

        const toggle = () => {
            const isOpen = !submenu.hidden;

            submenu.hidden = isOpen;
            trigger.setAttribute("aria-expanded", String(!isOpen));
            li.classList.toggle("open", !isOpen);
            li.classList.toggle("expanded", !isOpen);
        };

        trigger.addEventListener("click", toggle);

        // Also allow keyboard activation.
        trigger.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggle();
            }
        });
    });
});

document.addEventListener('astro:page-load', () => {
    const navSpans = document.querySelectorAll('#nav-menu span');
    const currentPath = window.location.pathname;

    navSpans.forEach(span => {
        const link = span.querySelector('a');
        
        if (link) {
            const href = link.getAttribute('href');
            
            // Condition 1: href matches currentPath exactly
            const isExactMatch = (href === currentPath);
            
            // Condition 2: currentPath contains the path/href (avoiding root '/' matching everything)
            const isPartialMatch = href && href !== '/' && currentPath.includes(href);

            if (href === currentPath) {
                // Add class if not already present
                if (!span.classList.contains('activeNavMenuElement')) {
                    span.classList.add('activeNavMenuElement');
                }
            } else {
                // Condition 3: Remove class if present and neither condition matched
                if (span.classList.contains('activeNavMenuElement')) {
                    span.classList.remove('activeNavMenuElement');
                }
            }
        } else if (currentPath.includes(span.id)) {
            if (!span.classList.contains('activeNavMenuElement')) {
                span.classList.add('activeNavMenuElement');
            }
        } else {
            // Fallback if no <a> tag is inside the span
            if (span.classList.contains('activeNavMenuElement')) {
                span.classList.remove('activeNavMenuElement');
            }
        }
    });
});