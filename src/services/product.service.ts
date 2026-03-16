import { apiClient } from "../api/axios";
import { ENDPOINTS } from "../api/endpoints";
import type { Product, ApiResponse, ProductsResponse } from "../types/product.types";

export const productService = {
  getAllProducts: async (): Promise<Product[]> => {
    const response = await apiClient.get<ApiResponse<ProductsResponse>>(ENDPOINTS.PRODUCTS.GET_ALL);
    return response.data.data.products;
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await apiClient.get<ApiResponse<Product>>(ENDPOINTS.PRODUCTS.GET_ONE(id));
    return response.data.data;
  },
  
  getRelated: async (categoryId: string): Promise<Product[]> => {
    const response = await apiClient.get<ApiResponse<ProductsResponse>>(`/products?category=${categoryId}&limit=4`);
    return response.data.data.products;
  }
};