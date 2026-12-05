document.addEventListener('astro:page-load', () => {
    ChangeParagraphImageBasedOnTheme();
});

window.addEventListener('themeChange', () => {
    ChangeParagraphImageBasedOnTheme();
});

function ChangeParagraphImageBasedOnTheme() {
    const themeSelector = document.getElementById("theme-switcher");
    const isDark = themeSelector && themeSelector.value === "dark";

    const paragraphs = document.querySelectorAll("p.imageParagraph");

    paragraphs.forEach(p => {
        const link = p.querySelector("a");

        if (link && link.href.includes("Bright")) {
            if (isDark) link.href = link.href.replace("Bright", "Dark");
        }
        else if (link && link.href.includes("Dark")) {
            if (!isDark) link.href = link.href.replace("Dark", "Bright");
        }
    });
}