export function getChapterSchema(position: string, keywords: string[], character: string[], contentLocation: string[], description: string, wordCount: number, language: string) {

    const title = language === "en" ? "Luci’s Quest for Reality" : "Luci und die Suche nach der Wirklichkeit";
    const urlTitle = language === "en" ? "https://lucisstory.com/en/stories/lucisQuest/" : "https://lucisstory.com/de/stories/lucisQuest/";
    const urlAuthor = language === "en" ? "https://lucisstory.com/en/about/aboutMe/" : "https://lucisstory.com/de/about/aboutMe/";
    const lang = language === "en" ? "en-US" : "de-DE";
    const country = language === "en" ? "Germany" : "Deutschland";
    const genre = language === "en" ? ["Contemporary Novel", "Psychological Novel", "Coming of Age", "Philosophical Novel", "Social Novel", "Literary Novel", "Free Novel"] : [ "Gegenwartsroman", "Psychologischer Roman", "Coming-of-Age", "Philosophischer Roman", "Gesellschaftsroman", "Literarischer Roman", "kostenloser Roman" ];

    return {
        "@context": "https://schema.org",
        "@type": "Book",

        "name": title,
         "url": urlTitle,

        "author": {
            "@type": "Person",
            "name": "Sebastian Bartsch",
            "url": urlAuthor
        },

        "copyrightHolder": {
            "@type": "Person",
            "name": "Sebastian Bartsch"
        },

        "copyrightYear": 2026,

        "countryOfOrigin": {
            "@type": "Country",
            "name": country
        },

        "inLanguage": lang,

        "position": position,

        "genre": genre,

        "keywords": keywords,

        "character": character,

        contentLocation: contentLocation,

        "description": description,

        "wordCount": wordCount,

        "isAccessibleForFree": true,

        "accessibilityFeature": [
            "largePrint",
        ],
        "accessibilityHazard": [
            "noFlashingHazard",
            "noMotionSimulationHazard",
            "noSoundHazard"
        ]
    };
}