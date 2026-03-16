import { useState, useEffect } from "react";
import { productService } from "../services/product.service";
import type { Product } from "../types/product.types";

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const data = await productService.getAllProducts();
        setProducts(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch products");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, isLoading, error };
};


export const useProduct = (id: string | undefined) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to fetch product");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  return { product, isLoading, error };
};


export const useRelatedProducts = (categoryId?: string) => {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) return;

    const fetchRelated = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await productService.getRelated(categoryId);
        setRelatedProducts(data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to load related products");
        console.error("Related products error:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelated();
  }, [categoryId]);

  return { relatedProducts, isLoading, error };
};