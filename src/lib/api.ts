import type { XSchoolData } from "./types";

const API_URL = "https://admin.wemark.pro/api/tasks-xschool/";

export async function getXSchoolData(): Promise<XSchoolData> {
  const response = await fetch(API_URL, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch xSchool data: ${response.status}`);
  }

  return response.json();
}

export function normalizeProgramHtml(html: string): string {
  return html
    .replace(/<ul>\s*<\/ul>/gi, "")
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "")
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)+/gi, "<p>")
    .replace(/(?:\s|&nbsp;|<br\s*\/?>)+<\/p>/gi, "</p>")
    .replace(/(?:<br\s*\/?>|\s|&nbsp;)+(?=<\/li>)/gi, "")
    .replace(/<p>([\s\S]*?)<\/p>/gi, (full, inner: string) => {
      const outsideStrong = inner
        .replace(/<strong>[\s\S]*?<\/strong>/gi, "")
        .replace(/&nbsp;|\s/gi, "");
      const plainText = inner.replace(/<[^>]+>/g, "").trim();

      if (
        outsideStrong === "" &&
        plainText.length > 0 &&
        plainText.length < 40 &&
        plainText === plainText.toUpperCase()
      ) {
        return `<h3>${plainText}</h3>`;
      }

      return full;
    });
}

export function normalizeFaqHtml(html: string): string {
  return html
    .replace(/<p>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>/gi, "")
    .trim();
}
