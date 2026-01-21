"use client";

interface MarkdownContentProps {
  htmlContent: string;
}

export default function MarkdownContent({ htmlContent }: MarkdownContentProps) {
  return (
    <div
      className="prose prose-lg max-w-none dark:prose-invert"
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}
