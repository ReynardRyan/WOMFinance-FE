import apiClient from './axios';
import { Product, ProductsResponse } from '../types/product';

export const getProducts = async (): Promise<ProductsResponse> => {
  const response = await apiClient.get<ProductsResponse>('/products');
  return response.data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const response = await apiClient.get<Product>(`/products/${id}`);
  return response.data;
};
