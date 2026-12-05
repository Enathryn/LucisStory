export function getAboutMeSchema(language: string) {

    const title = language === "en" ? "Luci’s Quest for Reality" : "Luci und die Suche nach der Wirklichkeit";
    const urlTitle = language === "en" ? "https://lucisstory.com/en/stories/lucisQuest/" : "https://lucisstory.com/de/stories/lucisQuest/";
    const job = language === "en" ? "Author" : "Autor";
    const description = language === "en" ? "Learn more about the person behind Luci, her story, and the project as a whole." : "Erfahre mehr über den Menschen hinter Luci, ihrer Geschichte und dem gesamten Projekt.";

    return {
        "@context": "https://schema.org",
        "@type": "Person",

        "name": "Sebastian Bartsch",
        "jobTitle": job,
        "email": "mailto:lucisstory@outlook.com",

        "description": description,

        "workPerformed": [
            {
            "@type": "CreativeWork",
            "name": title,
            "sameAs": urlTitle
            }
        ]
    };
}
