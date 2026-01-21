"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChapterMetadata } from "@/lib/markdown";

interface MobileMenuProps {
  chapters: ChapterMetadata[];
}

export default function MobileMenu({ chapters }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700"
        aria-label="메뉴 열기"
      >
        <svg
          className="w-6 h-6 text-gray-900 dark:text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
          <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 overflow-y-auto md:hidden">
            <div className="p-4">
              <Link
                href="/"
                className="block mb-6"
                onClick={() => setIsOpen(false)}
              >
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  커서 가이드
                </h1>
              </Link>

              <nav className="space-y-1">
                {chapters.map((chapter) => {
                  const isActive = pathname === `/book/${chapter.slug}`;
                  return (
                    <Link
                      key={chapter.slug}
                      href={`/book/${chapter.slug}`}
                      onClick={() => setIsOpen(false)}
                      className={`block px-3 py-2 rounded-lg transition-colors ${
                        isActive
                          ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      <span className="text-sm font-medium">
                        {chapter.title}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
