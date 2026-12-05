window.horizontalScrolling = function() {
    const storyTitle = document.getElementById('story-title');
    const storyTitlePath = document.getElementById('story-title-path');
    const animationDuration = 15; // seconds
    const waitTime = 5; // seconds


    function checkAndAnimateScrolling() {
        storyTitlePath.classList.remove('scrolling');
        storyTitlePath.style.removeProperty('--scroll-distance');
        storyTitlePath.style.removeProperty('--scroll-duration');
        storyTitlePath.style.transform = 'translateX(0)';

        if (storyTitlePath.scrollWidth > storyTitle.offsetWidth) {
            storyTitle.style.justifyContent = "flex-start"; 
            const distance = storyTitlePath.scrollWidth - storyTitle.offsetWidth;
            storyTitlePath.style.setProperty('--scroll-distance', `-${distance}px`);
            storyTitlePath.style.setProperty('--scroll-duration', `${animationDuration}s`);
            storyTitlePath.classList.add('scrolling');
        }
        else {
            storyTitle.style.justifyContent = "center"; 
        }
    }

    storyTitlePath.addEventListener('animationend', () => {
        setTimeout(() => {
            // Fade out
            storyTitlePath.classList.add('fade-out');
            // Wait for fade-out transition to finish
            storyTitlePath.addEventListener('transitionend', function handler() {
                storyTitlePath.removeEventListener('transitionend', handler);

                // Remove scrolling class and reset position
                storyTitlePath.classList.remove('scrolling');
                storyTitlePath.style.transform = 'translateX(0)';
                // Force reflow
                void storyTitlePath.offsetWidth;

                // Fade in after short delay
                setTimeout(() => {
                    storyTitlePath.classList.remove('fade-out');
                    storyTitlePath.addEventListener('transitionend', function handler2() {
                        storyTitlePath.removeEventListener('transitionend', handler2);
                        checkAndAnimateScrolling();
                    });
                }, 10);
            });
        }, waitTime * 1000);
    });

    checkAndAnimateScrolling();
    window.addEventListener('load', checkAndAnimateScrolling);
    window.addEventListener('resize', checkAndAnimateScrolling);
    window.addEventListener('fontsizechange', () => {
        setTimeout(checkAndAnimateScrolling, 1000);
    });
};