import { useState, useEffect } from "react";
import { categoryService } from "../services/category.service";
import type { Category } from "../types/category.types";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setIsLoading(true);
        setError(null); 
        
        const data = await categoryService.getAllCategories();
        setCategories(data);
      } catch (err: any) {
        const errorMessage = err.response?.data?.message || err.message || "Failed to fetch categories";
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, isLoading, error };
};