
export const HIGHLIGHT_KEY = 'highlightedIds';

if (typeof window !== 'undefined') {

    document.addEventListener('click', (e: MouseEvent) => {
        const selection = window.getSelection();
        if (selection && selection.toString().length > 0) return;

        const infoLink = (e.target as HTMLElement).closest('#storyInfoLink');
        if (infoLink)  return;
        
        const target = (e.target as HTMLElement).closest('.story');

        if (!target?.classList.contains("text")) return;
        
        if (target) {
            const isHighlighted = target.classList.toggle('highlighted');
            const id = target.id;

            const storedData = localStorage.getItem(HIGHLIGHT_KEY);
            let highlightedIds: string[] = storedData ? JSON.parse(storedData) : [];

            if (isHighlighted) {
                if (!highlightedIds.includes(id)) {
                    highlightedIds.push(id);
                }
            } else {
                highlightedIds = highlightedIds.filter(item => item !== id); 
            }

            localStorage.setItem(HIGHLIGHT_KEY, JSON.stringify(highlightedIds));
        }
    });

    document.addEventListener('astro:page-load', () => {
            const HIGHLIGHT_KEY = 'highlightedIds'; // Match your key
            const storedData = localStorage.getItem(HIGHLIGHT_KEY);
            
            if (!storedData) return;

            const highlightedIds: string[] = JSON.parse(storedData);
            const foundID = false;

            // Find each saved ID on the page and add the highlighted class
            highlightedIds.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.classList.add('highlighted');
                }
            });
        });

}