import { apiClient } from './client';
import { Category, CreateCategoryData } from '../../types/category';

export const categoryApi = {
  getCategories: async (): Promise<Category[]> => {
    return apiClient.get<Category[]>('/categories');
  },

  getCategory: async (id: string): Promise<Category> => {
    return apiClient.get<Category>(`/categories/${id}`);
  },

  createCategory: async (data: CreateCategoryData): Promise<Category> => {
    return apiClient.post<Category>('/categories', data);
  },

  updateCategory: async (id: string, data: Partial<CreateCategoryData>): Promise<Category> => {
    return apiClient.put<Category>(`/categories/${id}`, data);
  },

  deleteCategory: async (id: string): Promise<void> => {
    await apiClient.delete(`/categories/${id}`);
  },
};

