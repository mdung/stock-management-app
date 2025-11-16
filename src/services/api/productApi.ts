import { apiClient } from './client';
import { Product, CreateProductData } from '../../types/product';
import { PaginatedResponse } from '../../types/api';

export const productApi = {
  getProducts: async (params?: any): Promise<PaginatedResponse<Product>> => {
    return apiClient.get<PaginatedResponse<Product>>('/products', params);
  },

  getProduct: async (id: string): Promise<Product> => {
    return apiClient.get<Product>(`/products/${id}`);
  },

  createProduct: async (data: CreateProductData): Promise<Product> => {
    return apiClient.post<Product>('/products', data);
  },

  updateProduct: async (id: string, data: Partial<CreateProductData>): Promise<Product> => {
    return apiClient.put<Product>(`/products/${id}`, data);
  },

  deleteProduct: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },

  searchProducts: async (query: string): Promise<Product[]> => {
    return apiClient.get<Product[]>('/products/search', { q: query });
  },
};

