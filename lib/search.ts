"use client";

import Fuse, { FuseResultMatch } from "fuse.js";
import { ChapterMetadata } from "./markdown";

export interface SearchResult {
  chapter: ChapterMetadata;
  score: number;
  matches?: readonly FuseResultMatch[];
}

let searchIndex: Fuse<ChapterMetadata> | null = null;

export function initializeSearchIndex(chapters: ChapterMetadata[]): void {
  searchIndex = new Fuse(chapters, {
    keys: ["title", "description"],
    threshold: 0.3,
    includeMatches: true,
  });
}

export function searchChapters(query: string): SearchResult[] {
  if (!searchIndex) {
    return [];
  }

  if (!query.trim()) {
    return [];
  }

  const results = searchIndex.search(query);
  return results.map((result) => ({
    chapter: result.item,
    score: result.score || 0,
    matches: result.matches,
  }));
}
