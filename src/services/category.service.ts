import { apiClient } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type { Category, ApiResponse } from "../types/category.types";

export const categoryService = {
  getAllCategories: async (): Promise<Category[]> => {
    const response = await apiClient.get<ApiResponse<Category[]>>(ENDPOINTS.CATEGORIES.GET_ALL);
    return response.data.data; 
  },

  getCategoryById: async (id: string): Promise<Category> => {
    const response = await apiClient.get<ApiResponse<Category>>(ENDPOINTS.CATEGORIES.GET_ONE(id));
    return response.data.data;
  },

  createCategory: async (categoryData: Partial<Category>): Promise<Category> => {
    const response = await apiClient.post<ApiResponse<Category>>(ENDPOINTS.CATEGORIES.CREATE, categoryData);
    return response.data.data;
  }
};