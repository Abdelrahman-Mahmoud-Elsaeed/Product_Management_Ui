export interface Category {
  _id: string;
  name: string;
  icon:string
  description?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  status?: number;
}