import apiClient from './axios';
import { ProductsResponse } from '../types/product';

export const getProducts = async (): Promise<ProductsResponse> => {
  const response = await apiClient.get<ProductsResponse>('/products');
  return response.data;
};
