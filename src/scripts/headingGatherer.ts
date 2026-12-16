type StoryEntry = {
    styles?: string[];
    de?: string;
    en?: string;
};

type ContentFile = {
    lang?: string;
    novel?: string;
    chapter?: number;
    act?: number;
    type?: string;
    identifier?: string;
    Data?: StoryEntry[];
};

const lucisQuestFiles = import.meta.glob<ContentFile>(
    "../content/stories/lucisQuest/**/*.json",
    { eager: true, import: "default" },
);

const aboutFiles = import.meta.glob<ContentFile>(
    "../content/about/**/*.json",
    { eager: true, import: "default" },
);

export function getStoryTitle(story: string, lang: string) : string {
    if (story === "LucisQuest"){
        if (lang === "de") return "Luci und die Suche nach der Wirklichkeit";
        else if (lang === "en") return "Luci’s Quest for Reality";

        console.log(`Language not supported: ${lang}`);
        return "";
    }

    console.log(`Unbekannte Story: ${story}`);
    return "";
}


// To get Act Heading use chapter -1
export function getStoryHeading(story: string, act: number, chapter: number, lang: string): string {
    const files = getFiles(story);
    const processedChapter = chapter < 0 ? 1 : chapter;

    const file = Object.values(files).find(
        (file) =>
            file.novel === story &&
            file.lang === lang &&
            file.chapter === processedChapter &&
            file.act === act,
    );

    const heading = chapter < 0 ? "actHeading" : "chapterHeading";
    const entry = file?.Data?.find((entry) =>
        entry.styles?.includes(heading),
    );

    if (entry === null) console.log(`No Heading found for: Story ${story}; Act ${act}; Chapter ${chapter}; Lang ${lang}`);

    if (lang === "de") return entry?.de ?? "";
    if (lang === "en") return entry?.en ?? "";

    console.log(`Language not supported: ${lang}`);
    return "";
}

export function getAddendumHeading(story: string, type: string, identifier: string, lang: string): string {
    const files = getFiles(story);

    const file = Object.values(files).find(
        (file) =>
            file.novel === story &&
            file.lang === lang &&
            file.type === type &&
            file.identifier === identifier,
    );

    const entry = file?.Data?.find((entry) =>
        entry.styles?.includes("chapterHeading"),
    );

    if (entry === null) console.log(`No Heading found for: Story ${story}; Type ${type}; Identifier ${identifier}; Lang ${lang}`);

    if (lang === "de") return entry?.de ?? "";
    if (lang === "en") return entry?.en ?? "";

    console.log(`Language not supported: ${lang}`);
    return "";
}

export function getAboutHeading(identifier: string, lang: string): string {
    const file = Object.values(aboutFiles).find(
        (file) =>
            file.lang === lang &&
            file.identifier === identifier,
    );

    const entry = file?.Data?.find((entry) =>
        entry.styles?.includes("chapterHeading"),
    );

    if (entry === null) console.log(`No Heading found for: Identifier ${identifier}; Lang ${lang}`);

    if (lang === "de") return entry?.de ?? "";
    if (lang === "en") return entry?.en ?? "";

    console.log(`Language not supported: ${lang}`);
    return "";
}

export function getOtherHeading(type: string, lang: string) : string {
    if (type === "LucisStory"){
        if (lang === "de") return "Lucis Geschichte";
        else if (lang === "en") return "Luci’s Story";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "Contact"){
        if (lang === "de") return "Kontakt";
        else if (lang === "en") return "Contact";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "Changelog"){
        if (lang === "de") return "Änderungshistorie";
        else if (lang === "en") return "Changelog";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "ProjectBackground"){
        if (lang === "de") return "Projekt-Hintergrund";
        else if (lang === "en") return "Project Background";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "Addendum"){
        if (lang === "de") return "Addendum";
        else if (lang === "en") return "Addendum";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "LucisFellows"){
        if (lang === "de") return "Lucis Mitmenschen und andere Wesen";
        else if (lang === "en") return "Luci’s Fellows and Other Beings";

        console.log(`Language not supported: ${lang}`);
        return "";
    }
    else if (type === "LucisPlaces"){
        if (lang === "de") return "Besondere Orte";
        else if (lang === "en") return "Special Places";

        console.log(`Language not supported: ${lang}`);
        return "";
    }

    console.log(`Unbekannter Type: ${type}`);
    return "";
}

function getFiles(story: string): Record<string, ContentFile> {
    if (story === "LucisQuest") return lucisQuestFiles;
    else {
        console.log(`Unbekannte Story: ${story}`);
        return {};
    }
}