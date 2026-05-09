import type { Article } from "../types/article";
import { formatDate } from "../utils/formatDate";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-red-300 dark:hover:border-red-700 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      {article.urlToImage ? (
        <div className="relative overflow-hidden">
          <img
            src={article.urlToImage}
            alt={article.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="w-full h-44 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <svg
            className="w-10 h-10 text-gray-300 dark:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6V7.5z"
            />
          </svg>
        </div>
      )}
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-bold uppercase tracking-wide text-red-600 dark:text-red-400 mb-1.5">
          {article.source.name}
        </span>
        <h3 className="font-bold text-gray-900 dark:text-gray-100 leading-snug line-clamp-2 mb-3 group-hover:text-red-700 dark:group-hover:text-red-400 transition-colors">
          {article.title}
        </h3>
        {article.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
            {article.description}
          </p>
        )}
        <div className="mt-auto pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center text-xs text-gray-500 dark:text-gray-500">
          <time dateTime={article.publishedAt}>
            {formatDate(article.publishedAt)}
          </time>
        </div>
      </div>
    </a>
  );
}
