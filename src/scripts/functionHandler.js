document.addEventListener('astro:page-load', () => {
    const storyLinkOptionElement = document.querySelector('.storyLinkOption');

    if (!storyLinkOptionElement) return;

    const storyLinkOptionEnabledEn = "Enable highlighting of these names.";
    const storyLinkOptionDisabledEn = "Disable highlighting of these names.";
    const storyLinkOptionEnabledDe = "Hervorhebung dieser Namen aktivieren.";
    const storyLinkOptionDisabledDe = "Hervorhebung dieser Namen deaktivieren.";

    let storyLinkHighlighting = localStorage.getItem('storyLinkHighlighting');

    if (storyLinkHighlighting === null || storyLinkHighlighting === 'true') {
        localStorage.setItem('storyLinkHighlighting', 'true');
        storyLinkHighlighting = true;
    } else {
        storyLinkHighlighting = false;
    }

    setStoryLinkOptionElement(storyLinkHighlighting);
    storyLinkOptionElement.addEventListener('click', setStoryLinkOptionOnClick);

    function setStoryLinkOptionOnClick() {
        const targetValue = !storyLinkHighlighting;
        localStorage.setItem('storyLinkHighlighting', targetValue);
        storyLinkHighlighting = targetValue;

        setStoryLinkOptionElement(targetValue);
        toggleLinks(targetValue);
    }

    function toggleLinks(targetValue) {
        const linkElements = document.getElementsByClassName("storyInfoLink");

        Array.from(linkElements).forEach(element => {
            element.classList.toggle('inactive', !targetValue);
        });
    }

    function setStoryLinkOptionElement(state) {
        var currentPathLang = window.location.pathname.startsWith("/de/") ? "de" : "en";

        if (state === true) {
            if (currentPathLang === "en") storyLinkOptionElement.innerHTML = storyLinkOptionDisabledEn;
            else storyLinkOptionElement.innerHTML = storyLinkOptionDisabledDe;
        } else {
            if (currentPathLang === "en") storyLinkOptionElement.innerHTML = storyLinkOptionEnabledEn;
            else storyLinkOptionElement.innerHTML = storyLinkOptionEnabledDe;
        }
    }
});

document.addEventListener('astro:page-load', () => {
    const handwritingOptionElement = document.querySelector('.handwritingOption');

    if (!handwritingOptionElement) return;

    const handwritingOptionEnabledEn = "Enable display of handwriting fonts.";
    const handwritingOptionDisabledEn = "Disable display of handwriting fonts completely.";
    const handwritingOptionEnabledDe = "Anzeige von Handschriften aktivieren.";
    const handwritingOptionDisabledDe = "Anzeige von Handschriften gänzlich deaktivieren.";

    let handwritingIsActive = localStorage.getItem('handwritingIsActive');

    if (handwritingIsActive === null) {
        localStorage.setItem('handwritingIsActive', 'true');
        handwritingIsActive = true;
    } else if (handwritingIsActive === 'true') {
        handwritingIsActive = true;
    } else {
        handwritingIsActive = false;
    }

    setHandwritingOptionElement(handwritingIsActive);
    handwritingOptionElement.addEventListener('click', setHandwritingOptionOnClick);

    function setHandwritingOptionOnClick() {
        const targetValue = !handwritingIsActive;
        localStorage.setItem('handwritingIsActive', targetValue);
        handwritingIsActive = targetValue;

        setHandwritingOptionElement(targetValue);
    }

    function setHandwritingOptionElement(state) {
        var currentPathLang = window.location.pathname.startsWith("/de/") ? "de" : "en";

        if (state === true) {
            if (currentPathLang === "en") handwritingOptionElement.innerHTML = handwritingOptionDisabledEn;
            else handwritingOptionElement.innerHTML = handwritingOptionDisabledDe;
        } else {
            if (currentPathLang === "en") handwritingOptionElement.innerHTML = handwritingOptionEnabledEn;
            else handwritingOptionElement.innerHTML = handwritingOptionEnabledDe;
        }
    }
});