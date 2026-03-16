export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface AuthResponse {
  status: number;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
}