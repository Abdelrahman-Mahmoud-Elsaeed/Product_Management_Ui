export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  rating: number; 
  reviews: number;
  discount: string;
  categoryId: string;
  createdBy: string;
  image: {
    large: string;
    medium?: string; 
    small: string;
    placeholder: string;
    webp?: string;
    avif?: string;
  };
}

export interface ProductsResponse {
  total: number
  page: number
  limit: number
  products: Product[]
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  status: number;
}