"use client";

import { useEffect, useState } from "react";
import { getAllProgress, calculateOverallProgress } from "@/lib/progress";
import { ChapterMetadata } from "@/lib/markdown";

interface ProgressBarProps {
  chapters: ChapterMetadata[];
}

export default function ProgressBar({ chapters }: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const progressData = getAllProgress();
      const overall = calculateOverallProgress(chapters.length, progressData);
      setProgress(overall);
    };

    updateProgress();

    // 스토리지 변경 이벤트 리스너
    window.addEventListener("storage", updateProgress);
    window.addEventListener("progress-changed", updateProgress);

    return () => {
      window.removeEventListener("storage", updateProgress);
      window.removeEventListener("progress-changed", updateProgress);
    };
  }, [chapters.length]);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          전체 진행도
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {progress}%
        </span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
