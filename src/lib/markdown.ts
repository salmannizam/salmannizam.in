import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { slugify } from "@/lib/utils";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedMarkdown {
  html: string;
  headings: TocHeading[];
}

export function renderArticleMarkdown(markdown: string): RenderedMarkdown {
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  const renderer = new marked.Renderer();
  renderer.heading = ({ text, depth }) => {
    const cleanText = text.replace(/<[^>]+>/g, "").trim();
    const baseId = slugify(cleanText) || "section";
    const seen = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen}`;

    if (depth === 2 || depth === 3) {
      headings.push({ id, text: cleanText, level: depth });
    }
    return `<h${depth} id="${id}" class="scroll-mt-28">${text}</h${depth}>\n`;
  };

  const rawHtml = marked.parse(markdown || "", {
    renderer,
    gfm: true,
    breaks: false,
  }) as string;

  const cleanHtml = sanitizeHtml(rawHtml, {
    allowedTags: [
      "h1",
      "h2",
      "h3",
      "h4",
      "p",
      "br",
      "strong",
      "em",
      "u",
      "s",
      "blockquote",
      "ul",
      "ol",
      "li",
      "pre",
      "code",
      "a",
      "img",
      "hr",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "span",
    ],
    allowedAttributes: {
      a: ["href", "title", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      h1: ["id", "class"],
      h2: ["id", "class"],
      h3: ["id", "class"],
      h4: ["id", "class"],
      code: ["class"],
      pre: ["class"],
      span: ["class"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href || "";
        const isExternal = href.startsWith("http://") || href.startsWith("https://");
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {}),
          },
        };
      },
    },
  });

  return { html: cleanHtml, headings };
}
