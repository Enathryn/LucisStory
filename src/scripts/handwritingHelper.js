const elements = document.querySelectorAll('[class*="handwriting"]');
let currentHovered = null;

// Track hover state for each element
elements.forEach(el => {
    el.addEventListener('mouseover', (e) => {
        currentHovered = el;
        if (e.shiftKey) {
            if (!el.classList.contains("noHandwriting")) {
                el.classList.add("noHandwriting");
            }
        } else {
            el.classList.remove("noHandwriting");
        }
    });

    el.addEventListener('mouseleave', () => {
        if (currentHovered === el) {
            currentHovered = null;
        }
        el.classList.remove("noHandwriting");
    });
});

// Listen globally for Shift key presses while hovering
document.addEventListener('keydown', (e) => {
    if (e.key === 'Shift' && currentHovered) {
        if (!currentHovered.classList.contains("noHandwriting")) {
            currentHovered.classList.add("noHandwriting");
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'Shift' && currentHovered) {
        currentHovered.classList.remove("noHandwriting");
    }
});


// REMOVE HANDWRITING COMPLETELY
removeHandwriting();
function removeHandwriting() {
    let handwritingIsActive = localStorage.getItem('handwritingIsActive');
    if (handwritingIsActive === null) return;

    if (handwritingIsActive === 'false') {
        elements.forEach(element => {
            const classesToRemove = Array.from(element.classList).filter(cls => cls.startsWith('handwriting'));
            
            element.classList.remove(...classesToRemove);
        });
    }
}