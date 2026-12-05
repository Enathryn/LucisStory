const menuBtn = document.getElementById('menu-btn');
const diaryBtn = document.getElementById('diary-btn');

import { navArea } from './main.js';
import { diaryArea } from './main.js';
import { outerContainer } from './main.js';

// NAV AREA

menuBtn.addEventListener('click', function() {
    const currentNavArea = navArea();
    if (currentNavArea.classList.contains('navMenuTriggered')) {
        currentNavArea.style.display = 'none';
        menuBtn.classList.remove('active');
        currentNavArea.classList.remove('navMenuTriggered');
        outerContainer().classList.remove('navMenuTriggered');
    } else {
        currentNavArea.style.display = 'block';
        if (!menuBtn.classList.contains('active')) menuBtn.classList.add('active');
        if (!currentNavArea.classList.contains('navMenuTriggered')) currentNavArea.classList.add('navMenuTriggered');
    }
});

// DIARY

diaryBtn.addEventListener('click', function() {
    const currentNavArea = navArea();
    const currentDiaryArea = diaryArea();
    if (currentNavArea.classList.contains('diaryTriggered')) {
        currentDiaryArea.style.display = 'none';
        // diaryBtn.classList.remove('active');
        currentNavArea.classList.remove('diaryTriggered');
        outerContainer().classList.remove('diaryTriggered');
    } else {
        currentDiaryArea.style.display = 'block';
        if (!diaryBtn.classList.contains('active')) diaryBtn.classList.add('active');
        if (!currentNavArea.classList.contains('diaryTriggered')) currentNavArea.classList.add('diaryTriggered');  
    }
});