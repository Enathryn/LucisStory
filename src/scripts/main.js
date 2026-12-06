export const outerContainer = () => document.getElementById('outerContainer');
export const navArea = () => document.getElementById('nav-menu-area');
export const middleArea = () => document.getElementById('story-area');
export const storyArea = () => document.getElementById('story-area');
export const diaryArea = () => document.getElementById('diary-area');

const addendumFiles = import.meta.glob('../content/stories/lucisQuest/addendum/**/*.json', { eager: true });

function registerDiaryFunctions() {
    window.OpenAddendumPageInDiary = function(content) {
        const currentNavArea = navArea();
        const currentOuterContainer = outerContainer();
        const currentDiaryArea = diaryArea();

        const language = document.getElementById('lang-switcher').value;
        const matchingKey = Object.keys(addendumFiles).find(key => 
            key.endsWith(`/${content}-${language}.json`) || key === content
        );

        const fileData = matchingKey ? addendumFiles[matchingKey] : null;

        if (!fileData || !fileData.Data) {
            console.error("Addendum file not found for key:", content);
            return;
        }

        const paragraphs = fileData.Data;
        let s = "";

        for (const item of paragraphs) {
            const styles = item.styles ? item.styles.join(" ") : "";
            let textContent = "";

            if (language === "de") {
                textContent = item.de;
            } else if (language === "en") {
                textContent = item.en;
            } else {
                console.log("Language not handled!");
                textContent = item.en;
            }

            if (!textContent || textContent.trim() === "") {
                continue;
            }

            s += `<p class="${styles}">${textContent}</p>`;
        }

        if (currentOuterContainer && !currentOuterContainer.classList.contains('diaryTriggered')) {
            currentOuterContainer.classList.add('diaryTriggered');
        }

        if (currentNavArea && !currentNavArea.classList.contains('diaryTriggered')) {
            currentNavArea.classList.add('diaryTriggered');
        }

        if (currentDiaryArea.style.display === 'none') {
            currentDiaryArea.style.display = 'block';
        }

        const diaryBtn = document.getElementById('diary-btn');
        if (diaryBtn && !diaryBtn.classList.contains('active')) {
            diaryBtn.classList.add('active');
        }
        
        if (currentDiaryArea) {
            currentDiaryArea.innerHTML = s;
            currentDiaryArea.scrollTo({ top: 0 });
        }

        document.querySelectorAll('#diary-area a[data-location]').forEach(link => {
            const locationValue = link.getAttribute('data-contentID');

            if (!locationValue) return;
            
            link.removeAttribute('href');
            link.id = 'storyInfoLink';
            link.setAttribute('onclick', `OpenAddendumPageInDiary('${locationValue}')`);
        });
    };
}

document.addEventListener("astro:page-load", () => {
    registerDiaryFunctions();
});