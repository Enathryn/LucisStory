export function getChangelogSchema(language: string) {

    const name = language === "en" ? "Changelog" : "Änderungshistorie";
    const urlTitle = language === "en" ? "https://lucisstory.com/en/changelog/" : "https://lucisstory.com/de/changelog/";
    const description = language === "en" ? "Check out what's changed on Luci's Story and the individual tales since your last visit." : "Schau dir an, welche Änderungen sich an Lucis Geschichte und den einzelnen Erzählungen seit deinem letzten Besuch ergeben haben.";

    return {
        "@context": "https://schema.org",
        "@type": "ChangelogPage",
        "name": name,

        "description": description,
        "url": urlTitle,

        "mainEntity": {
          "@type": "Organization",
          "name": "Lucis Story",
          "url": "https://lucisstory.com/",
          "email": "mailto:lucisstory@outlook.com"
        }
    };
}