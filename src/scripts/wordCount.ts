const excludedStyles: string[] = [ "divider" ];

export function countWords<T extends Record<string, any>>(items: T[], languageKey: keyof T): number {
  let totalWords = 0;

  for (const item of items) {
    if (item.styles?.some((style: string) => excludedStyles.includes(style))) continue;

    const rawText = item[languageKey];

    if (typeof rawText === 'string' && rawText.trim().length > 0) {
      const cleanText = rawText
        .replace('[/nho][no]', ' ')
        .replace(/<br\s*[\/]?>/gi, ' ')          // Replace <br> with a space
        .replace(/<\/?[^>]+(>|$)/g, '')          // Remove HTML tags
        .replace(/\[\/?[^\]]+\]/g, '')           // Remove bracketed tags
        .replace(/\s+[–—-]\s+/g, ' ');           // Replace standalone dashes with a space

      const words = cleanText.trim().split(/\s+/);
      totalWords += words.length;
    }
  }

  return totalWords;
}

export function countWordsOverMultiChapters(jsonFiles: Record<string, any>, languageKey: string): number {
  let grandTotal = 0;

  const allChapters = Object.values(jsonFiles);

  for (const mod of allChapters) {
    // Vite stores the actual JSON content under the `.default` property
    const chapter = mod.default || mod; 
    const items = chapter.Data;

    if (Array.isArray(items) && items.length > 0) {
      grandTotal += countWords(items, languageKey);
    }
  }

  // console.log("WORDS ALL: " + grandTotal);
  return grandTotal;
}