import Link from "next/link";
import { getAllChapters } from "@/lib/markdown";
import HomeClient from "@/components/HomeClient";

export default function HomePage() {
  const chapters = getAllChapters();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            커서 사용법 가이드
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400">
            AI 기반 코드 에디터 커서를 마스터하세요
          </p>
        </header>

        <HomeClient chapters={chapters} />

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            전체 목차
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter) => (
              <Link
                key={chapter.slug}
                href={`/book/${chapter.slug}`}
                className="block p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {chapter.title}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {chapter.order}
                  </span>
                </div>
                {chapter.description && (
                  <p className="text-gray-600 dark:text-gray-400">
                    {chapter.description}
                  </p>
                )}
                <div className="mt-4 text-blue-600 dark:text-blue-400 font-medium">
                  읽기 →
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
