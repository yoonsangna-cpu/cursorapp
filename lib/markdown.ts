import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

const chaptersDirectory = path.join(process.cwd(), "content/chapters");

export interface ChapterMetadata {
  slug: string;
  title: string;
  order: number;
  description: string;
}

export interface Chapter extends ChapterMetadata {
  content: string;
  htmlContent: string;
}

export function getAllChapters(): ChapterMetadata[] {
  const fileNames = fs.readdirSync(chaptersDirectory);
  const chapters = fileNames
    .filter((name) => name.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, "");
      const fullPath = path.join(chaptersDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: (data.title as string) || slug,
        order: (data.order as number) || 0,
        description: (data.description as string) || "",
      };
    })
    .sort((a, b) => a.order - b.order);

  return chapters;
}

export async function getChapterBySlug(slug: string): Promise<Chapter | null> {
  try {
    const fullPath = path.join(chaptersDirectory, `${slug}.md`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    const processedContent = await remark().use(html).process(content);
    const htmlContent = String(processedContent);

    return {
      slug,
      title: (data.title as string) || slug,
      order: (data.order as number) || 0,
      description: (data.description as string) || "",
      content,
      htmlContent,
    };
  } catch (error) {
    return null;
  }
}

export function getChapterSlugs(): string[] {
  const fileNames = fs.readdirSync(chaptersDirectory);
  return fileNames
    .filter((name) => name.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}
