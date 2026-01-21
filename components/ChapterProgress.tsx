"use client";

import { useEffect, useState } from "react";
import { saveProgress, getProgress } from "@/lib/progress";

interface ChapterProgressProps {
  chapterId: string;
}

export default function ChapterProgress({ chapterId }: ChapterProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // 초기 진행도 로드
    setProgress(getProgress(chapterId));

    // 스크롤 이벤트 리스너
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollableHeight = documentHeight - windowHeight;

      if (scrollableHeight > 0) {
        const newProgress = Math.min(
          100,
          Math.round((scrollTop / scrollableHeight) * 100)
        );
        setProgress(newProgress);
        saveProgress(chapterId, newProgress);
        
        // 커스텀 이벤트 발생
        window.dispatchEvent(new Event("progress-changed"));
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // 초기 계산

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [chapterId]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          읽기 진행도
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {progress}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-green-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
