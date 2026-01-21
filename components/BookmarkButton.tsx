"use client";

import { useState, useEffect } from "react";
import {
  isBookmarked,
  toggleBookmark,
} from "@/lib/bookmarks";

interface BookmarkButtonProps {
  chapterId: string;
}

export default function BookmarkButton({ chapterId }: BookmarkButtonProps) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    setBookmarked(isBookmarked(chapterId));
  }, [chapterId]);

  const handleToggle = () => {
    const newState = toggleBookmark(chapterId);
    setBookmarked(newState);
    
    // 커스텀 이벤트 발생 (같은 탭에서 상태 동기화)
    window.dispatchEvent(new Event("bookmark-changed"));
  };

  return (
    <button
      onClick={handleToggle}
      className={`p-2 rounded-lg transition-colors ${
        bookmarked
          ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400"
          : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
      }`}
      title={bookmarked ? "북마크 제거" : "북마크 추가"}
    >
      <svg
        className={`w-5 h-5 ${bookmarked ? "fill-current" : ""}`}
        fill={bookmarked ? "currentColor" : "none"}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    </button>
  );
}
