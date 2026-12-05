document.addEventListener('astro:page-load', () => {
    const targetId = sessionStorage.getItem("scrollTargetParagraph");

    if (!targetId) return;

    const target = document.getElementById(targetId);

    if (target) target.scrollIntoView({block: "center", behavior: "instant"});

    sessionStorage.removeItem("scrollTargetParagraph");
});