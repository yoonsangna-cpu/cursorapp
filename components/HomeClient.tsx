"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChapterMetadata } from "@/lib/markdown";
import { getBookmarks } from "@/lib/bookmarks";
import { getLastReadChapter, getProgress } from "@/lib/progress";

interface HomeClientProps {
  chapters: ChapterMetadata[];
}

export default function HomeClient({ chapters }: HomeClientProps) {
  const [lastRead, setLastRead] = useState<string | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    setLastRead(getLastReadChapter());
    setBookmarks(getBookmarks());

    const handleStorageChange = () => {
      setLastRead(getLastReadChapter());
      setBookmarks(getBookmarks());
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("bookmark-changed", handleStorageChange);
    window.addEventListener("progress-changed", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("bookmark-changed", handleStorageChange);
      window.removeEventListener("progress-changed", handleStorageChange);
    };
  }, []);

  const lastReadChapter = lastRead
    ? chapters.find((ch) => ch.slug === lastRead)
    : null;
  const bookmarkedChapters = chapters.filter((ch) =>
    bookmarks.includes(ch.slug)
  );

  return (
    <div className="grid md:grid-cols-2 gap-6 mb-12">
      {lastReadChapter && (
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            최근 읽은 챕터
          </h2>
          <Link
            href={`/book/${lastReadChapter.slug}`}
            className="block group"
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {lastReadChapter.title}
            </h3>
            {lastReadChapter.description && (
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {lastReadChapter.description}
              </p>
            )}
            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 transition-all"
                  style={{ width: `${getProgress(lastReadChapter.slug)}%` }}
                />
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {getProgress(lastReadChapter.slug)}%
              </span>
            </div>
            <div className="mt-4 text-blue-600 dark:text-blue-400 font-medium">
              계속 읽기 →
            </div>
          </Link>
        </section>
      )}

      {bookmarkedChapters.length > 0 && (
        <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            북마크된 챕터
          </h2>
          <div className="space-y-3">
            {bookmarkedChapters.slice(0, 3).map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/book/${chapter.slug}`}
                className="block p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500">★</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {chapter.title}
                  </span>
                </div>
              </Link>
            ))}
            {bookmarkedChapters.length > 3 && (
              <div className="text-sm text-gray-600 dark:text-gray-400 pt-2">
                +{bookmarkedChapters.length - 3}개 더
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
