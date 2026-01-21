"use client";

const PROGRESS_KEY = "cursor-ebook-progress";
const LAST_READ_KEY = "cursor-ebook-last-read";

export interface ChapterProgress {
  chapterId: string;
  progress: number; // 0-100
  lastRead: number; // timestamp
}

export function saveProgress(chapterId: string, progress: number): void {
  if (typeof window === "undefined") return;
  
  try {
    const allProgress = getAllProgress();
    const existingIndex = allProgress.findIndex(
      (p) => p.chapterId === chapterId
    );

    const progressData: ChapterProgress = {
      chapterId,
      progress: Math.min(100, Math.max(0, progress)),
      lastRead: Date.now(),
    };

    if (existingIndex >= 0) {
      allProgress[existingIndex] = progressData;
    } else {
      allProgress.push(progressData);
    }

    localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
    localStorage.setItem(LAST_READ_KEY, chapterId);
  } catch (error) {
    console.error("Failed to save progress:", error);
  }
}

export function getProgress(chapterId: string): number {
  if (typeof window === "undefined") return 0;
  
  try {
    const allProgress = getAllProgress();
    const chapterProgress = allProgress.find((p) => p.chapterId === chapterId);
    return chapterProgress?.progress || 0;
  } catch {
    return 0;
  }
}

export function getAllProgress(): ChapterProgress[] {
  if (typeof window === "undefined") return [];
  
  try {
    const progress = localStorage.getItem(PROGRESS_KEY);
    return progress ? JSON.parse(progress) : [];
  } catch {
    return [];
  }
}

export function getLastReadChapter(): string | null {
  if (typeof window === "undefined") return null;
  
  try {
    return localStorage.getItem(LAST_READ_KEY);
  } catch {
    return null;
  }
}

export function calculateOverallProgress(
  totalChapters: number,
  progressData: ChapterProgress[]
): number {
  if (totalChapters === 0) return 0;
  
  const totalProgress = progressData.reduce(
    (sum, p) => sum + p.progress,
    0
  );
  return Math.round(totalProgress / totalChapters);
}
