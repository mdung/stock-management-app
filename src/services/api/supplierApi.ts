import { apiClient } from './client';
import { Supplier, CreateSupplierData } from '../../types/supplier';

export const supplierApi = {
  getSuppliers: async (): Promise<Supplier[]> => {
    return apiClient.get<Supplier[]>('/suppliers');
  },

  getSupplier: async (id: string): Promise<Supplier> => {
    return apiClient.get<Supplier>(`/suppliers/${id}`);
  },

  createSupplier: async (data: CreateSupplierData): Promise<Supplier> => {
    return apiClient.post<Supplier>('/suppliers', data);
  },

  updateSupplier: async (id: string, data: Partial<CreateSupplierData>): Promise<Supplier> => {
    return apiClient.put<Supplier>(`/suppliers/${id}`, data);
  },

  deleteSupplier: async (id: string): Promise<void> => {
    await apiClient.delete(`/suppliers/${id}`);
  },
};

