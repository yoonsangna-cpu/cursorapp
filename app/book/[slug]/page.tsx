import { notFound } from "next/navigation";
import { getChapterBySlug, getChapterSlugs } from "@/lib/markdown";
import MarkdownContent from "@/components/MarkdownContent";
import BookmarkButton from "@/components/BookmarkButton";
import ChapterProgress from "@/components/ChapterProgress";

export async function generateStaticParams() {
  const slugs = getChapterSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function ChapterPage({
  params,
}: {
  params: { slug: string };
}) {
  const chapter = await getChapterBySlug(params.slug);

  if (!chapter) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto">
      <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {chapter.title}
          </h1>
          {chapter.description && (
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-400">
              {chapter.description}
            </p>
          )}
        </div>
        <BookmarkButton chapterId={chapter.slug} />
      </div>

      <div className="mb-4">
        <ChapterProgress chapterId={chapter.slug} />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-8 shadow-sm">
        <MarkdownContent htmlContent={chapter.htmlContent} />
      </div>
    </article>
  );
}
