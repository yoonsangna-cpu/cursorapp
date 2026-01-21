import { getAllChapters } from "@/lib/markdown";
import Sidebar from "@/components/Sidebar";
import SearchBar from "@/components/SearchBar";
import ProgressBar from "@/components/ProgressBar";
import MobileMenu from "@/components/MobileMenu";

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const chapters = getAllChapters();

  return (
    <div className="flex min-h-screen">
      <MobileMenu chapters={chapters} />
      <Sidebar chapters={chapters} />
      <div className="flex-1 md:ml-64">
        <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-4 md:px-6 py-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex-1">
              <SearchBar chapters={chapters} />
            </div>
            <div className="w-full md:w-64">
              <ProgressBar chapters={chapters} />
            </div>
          </div>
        </header>
        <main className="px-4 md:px-6 py-6 md:py-8">{children}</main>
      </div>
    </div>
  );
}
