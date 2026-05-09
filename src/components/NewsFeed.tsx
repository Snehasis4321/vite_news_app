import { useState } from "react";
import { useArticles } from "../hooks/useArticles";
import { ArticleCard } from "./ArticleCard";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import LoadingSpinner from "./LoadingSpinner";

const articlesPerPage = 30;

function NewsFeed() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const { articles, total, isLoading, error } = useArticles(
    currentPage,
    searchQuery
  );

  function handleSearch(query: string) {
    setSearchQuery(query);
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header */}
      <header className="bg-gray-900 dark:bg-black border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              <span className="text-red-500 font-bold">Breaking</span> <span className="text-white font-bold">News</span>
            </h1>
            <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isLoading && <LoadingSpinner />}

        {error && (
          <div role="alert" className="text-center text-red-600 dark:text-red-400 py-16 text-lg font-medium">
            {error}
          </div>
        )}

        {!isLoading && !error && articles.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-16 text-lg">
            No articles found.
          </p>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(0, articlesPerPage).map((article, index) => (
              <ArticleCard key={`${article.url}-${index}`} article={article} />
            ))}
          </div>
        )}

        {!isLoading && !error && articles.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalArticles={total}
            articlesPerPage={articlesPerPage}
            onPageChange={handlePageChange}
          />
        )}
      </main>
    </div>
  );
}

export default NewsFeed;
