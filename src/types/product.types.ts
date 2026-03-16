export interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  categoryId: string;
  discount: string;
  image?: {
    large: string;
    small: string;
    placeholder: string;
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