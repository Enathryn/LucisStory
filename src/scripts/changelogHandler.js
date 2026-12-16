const changeLogMenuLink = () => document.querySelector("#changeLogMenuLink");
const newEntryStringEn = '<span class="highlightColor"> (new)</span>';
const newEntryStringDe = '<span class="highlightColor"> (neu)</span>';

initiate();
changeLogMenuLink().addEventListener("click", additionalOnclick);

function initiate() {
    const currentPathLang = window.location.pathname.startsWith("/de/") ? "de" : "en";

    if (checkNewEntry()) {
        if (currentPathLang === "en" && !changeLogMenuLink().innerHTML.includes(newEntryStringEn)) 
            changeLogMenuLink().innerHTML += newEntryStringEn;
        else if (currentPathLang === "de" && !changeLogMenuLink().innerHTML.includes(newEntryStringDe))
            changeLogMenuLink().innerHTML += newEntryStringDe;
    }
}

function additionalOnclick() {
    let text = changeLogMenuLink().innerHTML;
    text = text.replace(newEntryStringEn, "").replace(newEntryStringDe, "");
    changeLogMenuLink().innerHTML = text;

    localStorage.setItem("lastSeenChangeLogEntryCount", changeLogMenuLink().dataset.entries);
}

function checkNewEntry() {
    let savedChangelogEntryCount = localStorage.getItem('lastSeenChangeLogEntryCount');
    const currentChangelogEntryCount = changeLogMenuLink().dataset.entries;
    var newEntryAvailable;

    if (savedChangelogEntryCount === null || Number(savedChangelogEntryCount) < Number(currentChangelogEntryCount)) {
        newEntryAvailable = true;
    } else {
        newEntryAvailable = false;
    }

    return newEntryAvailable;
}