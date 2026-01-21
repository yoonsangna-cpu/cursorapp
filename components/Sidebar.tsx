"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChapterMetadata } from "@/lib/markdown";
import { isBookmarked } from "@/lib/bookmarks";
import { getProgress } from "@/lib/progress";
import { useEffect, useState } from "react";

interface SidebarProps {
  chapters: ChapterMetadata[];
}

export default function Sidebar({ chapters }: SidebarProps) {
  const pathname = usePathname();
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [progress, setProgress] = useState<Map<string, number>>(new Map());

  useEffect(() => {
    // 북마크와 진행도 상태 업데이트
    const bookmarkSet = new Set(
      chapters.filter((ch) => isBookmarked(ch.slug)).map((ch) => ch.slug)
    );
    setBookmarks(bookmarkSet);

    const progressMap = new Map(
      chapters.map((ch) => [ch.slug, getProgress(ch.slug)])
    );
    setProgress(progressMap);

    // 스토리지 변경 이벤트 리스너
    const handleStorageChange = () => {
      const newBookmarks = new Set(
        chapters.filter((ch) => isBookmarked(ch.slug)).map((ch) => ch.slug)
      );
      setBookmarks(newBookmarks);

      const newProgress = new Map(
        chapters.map((ch) => [ch.slug, getProgress(ch.slug)])
      );
      setProgress(newProgress);
    };

    window.addEventListener("storage", handleStorageChange);
    // 커스텀 이벤트도 리스닝 (같은 탭에서의 변경)
    window.addEventListener("bookmark-changed", handleStorageChange);
    window.addEventListener("progress-changed", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("bookmark-changed", handleStorageChange);
      window.removeEventListener("progress-changed", handleStorageChange);
    };
  }, [chapters]);

  return (
    <aside className="w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen overflow-y-auto fixed left-0 top-0 hidden md:block">
      <div className="p-4">
        <Link href="/" className="block mb-6">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            커서 가이드
          </h1>
        </Link>

        <nav className="space-y-1">
          {chapters.map((chapter) => {
            const isActive = pathname === `/book/${chapter.slug}`;
            const hasBookmark = bookmarks.has(chapter.slug);
            const chapterProgress = progress.get(chapter.slug) || 0;

            return (
              <Link
                key={chapter.slug}
                href={`/book/${chapter.slug}`}
                className={`block px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">
                        {chapter.title}
                      </span>
                      {hasBookmark && (
                        <span className="text-yellow-500" title="북마크됨">
                          ★
                        </span>
                      )}
                    </div>
                    {chapterProgress > 0 && (
                      <div className="mt-1">
                        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 transition-all"
                            style={{ width: `${chapterProgress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
