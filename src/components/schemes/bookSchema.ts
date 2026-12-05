import { countWordsOverMultiChapters } from "../../scripts/wordCount.ts"; 
import { getFellows } from "../../scripts/addendumGatherer.ts"; 
import { getPlaces } from "../../scripts/addendumGatherer.ts"; 


const chapterFiles = import.meta.glob('../../../../content/stories/lucisQuest/**/*.json', { eager: true });
const charactersDict = ["ashley", "chandra", "dakota", "esther", "fiona", "frank", "greg", "jack", "jasmin", "joshua", "kathy", "konny", "kristine", "lara", "lara2", "liv", "luci", "lucisFather", "lucisGrandparents", "lucisMother", "mary", "mia", "mimi", "missesAvena", "missesCole", "missesCollins", "missesEstevez", "missesGarcia", "missesKryll", "missesTalbot", "missLao", "missWilkerson", "missWilliams", "misterBenson", "misterMortensen", "misterPotts", "misterThornton", "nessie", "principalBlack", "principalBoyd", "rick", "shelby", "sky", "sophie", "timothy", "tris", "valerie", "victoria"];
const placesDict = ["ashleysPlace", "bitterroot", "blackAttic", "cascadiaBay", "cco", "chinook", "dormAtBitterroot", "enchantedDreams", "harbor", "kathysHome", "larasOldHome", "lighthouse", "lucisHome", "lucisParentsHouse", "nerdCulture", "rvPark", "stanleyHall"];


const computedWordCountChildrenEn = countWordsOverMultiChapters(chapterFiles, "en");
const charactersEn = getFellows(charactersDict, "en");
const placesEn = getPlaces(placesDict, "en");

const computedWordCountChildrenDe = countWordsOverMultiChapters(chapterFiles, "de");
const charactersDe = getFellows(charactersDict, "de");
const placesDe = getPlaces(placesDict, "de");

export const schemaDe = {
    "@context": "https://schema.org",
    "@type": "Book",

    "name": "Luci und die Suche nach der Wirklichkeit",
    "url": "https://lucisstory.com/de/stories/lucisQuest/",

    "author": {
        "@type": "Person",
        "name": "Sebastian Bartsch",
        "url": "https://lucisstory.com/de/about/aboutMe/"
    },

    "copyrightHolder": {
        "@type": "Person",
        "name": "Sebastian Bartsch"
    },

    "copyrightYear": 2026,

    "countryOfOrigin": {
        "@type": "Country",
        "name": "Deutschland"
    },

    "inLanguage": "de-DE",

    "genre": [ "Gegenwartsroman", "Psychologischer Roman", "Coming-of-Age", "Philosophischer Roman", "Gesellschaftsroman", "Literarischer Roman", "kostenloser Roman" ],

    "keywords": [ "Einsamkeit", "psychische Gesundheit", "Identität", "Zugehörigkeit", "Freundschaft", "Liebe", "Wirklichkeit", "Selbstfindung", "Verlust", "Trauer", "Selbstakzeptanz", "soziale Ausgrenzung", "Mobbing", "Kunst", "Wirklichkeit", "Wahrnehmung", "alternative Realität", "Fantasie", "Sinnsuche", "Cascadia Bay", "Oregon", "Roman online lesen", "Ich-Perspektive", "innerer Monolog", "Tagebucheinträge", "Chatprotokolle", "Briefe", "Intertextualität", "Autofiktion", "essayistische Prosa", "introspektive Literatur", "atmosphärische Literatur" ],

    "character": charactersDe,

    "contentLocation": placesDe,

    "description": "Luci und die Suche nach der Wirklichkeit ist ein umfangreicher, introspektiver psychologischer Gegenwartsroman mit Coming-of-Age-, philosophischen und fantastischen Elementen. Die Geschichte begleitet Luci auf ihrer Suche nach Zugehörigkeit, Identität, Liebe und der Bedeutung von Wirklichkeit – und erzählt dabei unter anderem von Einsamkeit, psychischer Gesundheit, Verlust und gesellschaftlicher Ausgrenzung, aber auch Kunst. Der abgeschlossene Roman ist vollständig kostenlos online verfügbar.",

    "wordCount": computedWordCountChildrenDe,

    "isAccessibleForFree": true,

    "accessibilityFeature": [
        "largePrint",
    ],
    "accessibilityHazard": [
        "noFlashingHazard",
        "noMotionSimulationHazard",
        "noSoundHazard"
    ]
}

export const schemaEn = {
    "@context": "https://schema.org",
    "@type": "Book",

    "name": "Luci’s Quest for Reality",
    "url": "https://lucisstory.com/en/stories/lucisQuest/",

    "author": {
        "@type": "Person",
        "name": "Sebastian Bartsch",
        "url": "https://lucisstory.com/en/about/aboutMe/"
    },

    "copyrightHolder": {
        "@type": "Person",
        "name": "Sebastian Bartsch"
    },

    "copyrightYear": 2026,

    "countryOfOrigin": {
        "@type": "Country",
        "name": "Germany"
    },

    "inLanguage": "en-US",

    "genre": ["Contemporary Novel", "Psychological Novel", "Coming of Age", "Philosophical Novel", "Social Novel", "Literary Novel", "Free Novel"],

    "keywords": ["Loneliness", "Mental Health", "Identity", "Belonging", "Friendship", "Love", "Reality", "Self-Discovery", "Loss", "Grief", "Self-Acceptance", "Social Exclusion", "Bullying", "Art", "Reality", "Perception", "Alternate Reality", "Fantasy", "Search for Meaning", "Cascadia Bay", "Oregon", "Read Novel Online", "First-Person Perspective", "Internal Monologue", "Diary Entries", "Chat Logs", "Letters", "Intertextuality", "Autofiction", "Essayistic Prose", "Introspective Literature", "Atmospheric Literature"],

    "character": charactersEn,

    "contentLocation": placesEn,

    "description": "Luci and the Search for Reality is an expansive, introspective contemporary psychological novel with coming-of-age, philosophical, and fantastical elements. The story follows Luci on her search for belonging, identity, love, and the meaning of reality itself, while exploring themes such as loneliness, mental health, loss, social exclusion, and art. Complete and self-contained, the novel is available to read online entirely free of charge.",

    "wordCount": computedWordCountChildrenEn,

    "isAccessibleForFree": true,

    "accessibilityFeature": [
        "largePrint",
    ],
    "accessibilityHazard": [
        "noFlashingHazard",
        "noMotionSimulationHazard",
        "noSoundHazard"
    ]
}