export interface TocItem {
  id: string;
  title: string;
  level: 2;
}

export interface RawBlogSection {
  id: string;
  blog_id?: string;
  heading: string;
  content: string;
  image?: string[];
  code?: string[];
  code_language?: string[];
  order?: number;
}

/**
 * Converts any heading text into a clean, URL-safe slug.
 * Handles special characters, punctuation, duplicate spaces, and non-ASCII characters.
 */
export function slugify(text: string): string {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Extracts ONLY top-level article sections from the blog data (no sub-sections).
 * Deduplicates IDs to guarantee unique anchor targets across the entire page.
 */
export function generateToc(sections: RawBlogSection[]): TocItem[] {
  const seenIds = new Set<string>();

  const getUniqueId = (candidate: string, fallback: string): string => {
    let base = candidate || fallback;
    let unique = base;
    let counter = 1;
    while (seenIds.has(unique)) {
      unique = `${base}-${counter}`;
      counter++;
    }
    seenIds.add(unique);
    return unique;
  };

  return sections.map((section, index) => {
    const rawHeading = section.heading || `Section ${index + 1}`;
    const baseSlug = slugify(rawHeading) || `section-${index + 1}`;
    const sectionId = getUniqueId(baseSlug, `section-${index + 1}`);

    return {
      id: sectionId,
      title: rawHeading,
      level: 2,
    };
  });
}
