"use client";

const BOOKMARKS_KEY = "cursor-ebook-bookmarks";

export function getBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  
  try {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : [];
  } catch {
    return [];
  }
}

export function addBookmark(chapterId: string): void {
  if (typeof window === "undefined") return;
  
  const bookmarks = getBookmarks();
  if (!bookmarks.includes(chapterId)) {
    bookmarks.push(chapterId);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
  }
}

export function removeBookmark(chapterId: string): void {
  if (typeof window === "undefined") return;
  
  const bookmarks = getBookmarks();
  const filtered = bookmarks.filter((id) => id !== chapterId);
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filtered));
}

export function isBookmarked(chapterId: string): boolean {
  if (typeof window === "undefined") return false;
  
  const bookmarks = getBookmarks();
  return bookmarks.includes(chapterId);
}

export function toggleBookmark(chapterId: string): boolean {
  if (isBookmarked(chapterId)) {
    removeBookmark(chapterId);
    return false;
  } else {
    addBookmark(chapterId);
    return true;
  }
}
