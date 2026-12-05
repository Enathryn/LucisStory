export function getContactSchema(language: string) {

    const name = language === "en" ? "Contact" : "Kontakt";
    const urlTitle = language === "en" ? "https://lucisstory.com/en/contact/" : "https://lucisstory.com/de/contact/";
    const description = language === "en" ? "Share your thoughts with me about Luci, her story, and the website itself." : "Teile deine Gedanken zu Lucis und ihrer Geschichte, aber auch der Website mit mir.";

    return {
        "@context": "https://schema.org",
        "@type": "ContactPage",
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