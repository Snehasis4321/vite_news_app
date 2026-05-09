import { useState, useEffect } from "react";
import type { Article, ApiResponse } from "../types/article";

export interface UseArticlesResult {
  articles: Article[];
  total: number;
  isLoading: boolean;
  error: string | null;
}

export function useArticles(page: number, search: string): UseArticlesResult {
  const [articles, setArticles] = useState<Article[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchArticles() {
      setIsLoading(true);
      setError(null);

      const baseUrl = "https://698af0ea0013e143a638.sfo.appwrite.run/";
      const params = new URLSearchParams();
      params.set("page", String(page));
      if (search) {
        params.set("search", search);
      }

      try {
        const response = await fetch(`${baseUrl}?${params.toString()}`, {
          signal: controller.signal,
        });

        const data: ApiResponse = await response.json();

        if (!data.success) {
          setError("Failed to load articles. Please try again.");
          setArticles([]);
          setTotal(0);
          return;
        }

        setArticles(data.articles);
        setTotal(data.total);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setError("Unable to load articles. Please check your connection.");
        setArticles([]);
        setTotal(0);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchArticles();

    return () => {
      controller.abort();
    };
  }, [page, search]);

  return { articles, total, isLoading, error };
}
