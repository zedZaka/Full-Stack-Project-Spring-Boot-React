export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface User {
  id: number;
  name: string;
  email: string;
  products: Product[];
}

export interface LoginCredentials {
  email: string;
  password: string;
}