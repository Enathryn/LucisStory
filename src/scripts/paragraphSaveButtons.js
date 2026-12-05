function initHighlightButtons() {
    const storyArea = document.getElementById('story-area');
    const prevBtn = document.getElementById('prevHighlightedParagraph-btn');
    const nextBtn = document.getElementById('nextHighlightedParagraph-btn');

    if (!storyArea || !prevBtn || !nextBtn) return;

    function updateButtonStates() {
        const highlightedParagraphs = storyArea.querySelectorAll('p.highlighted');
        if (highlightedParagraphs.length === 0) {
            prevBtn.classList.remove('active');
            nextBtn.classList.remove('active');
            return;
        }

        const containerRect = storyArea.getBoundingClientRect();
        let hasAbove = false;
        let hasBelow = false;

        highlightedParagraphs.forEach(p => {
            const pRect = p.getBoundingClientRect();
            if (pRect.bottom < containerRect.top) {
                hasAbove = true;
            }
            if (pRect.top > containerRect.bottom) {
                hasBelow = true;
            }
        });

        prevBtn.classList.toggle('active', hasAbove);
        nextBtn.classList.toggle('active', hasBelow);
    }

    function scrollToHighlight(direction) {
        const highlightedParagraphs = Array.from(storyArea.querySelectorAll('p.highlighted'));
        if (highlightedParagraphs.length === 0) return;

        const containerRect = storyArea.getBoundingClientRect();

        if (direction === 'next') {
            const target = highlightedParagraphs.find(p => p.getBoundingClientRect().top > containerRect.bottom);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        } else if (direction === 'prev') {
            const target = highlightedParagraphs.reverse().find(p => p.getBoundingClientRect().bottom < containerRect.top);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    storyArea.removeEventListener('scroll', updateButtonStates);
    storyArea.addEventListener('scroll', updateButtonStates);
    
    prevBtn.onclick = () => scrollToHighlight('prev');
    nextBtn.onclick = () => scrollToHighlight('next');

    updateButtonStates();
}

document.addEventListener('astro:page-load', initHighlightButtons);