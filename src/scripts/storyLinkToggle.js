document.addEventListener('astro:page-load', () => {
    let storedValue = localStorage.getItem('storyLinkHighlighting');
    let targetValue = storedValue === null ? true : storedValue === 'true';

    const linkElements = document.querySelectorAll('[id=storyInfoLink]');

    Array.from(linkElements).forEach(element => {
        element.classList.toggle('inactive', !targetValue);
    });
});