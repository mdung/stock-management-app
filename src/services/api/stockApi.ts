import { apiClient } from './client';
import { StockTransaction, StockLevel, StockInData, StockOutData, StockAdjustmentData } from '../../types/stock';
import { PaginatedResponse } from '../../types/api';

export const stockApi = {
  getStockLevels: async (): Promise<StockLevel[]> => {
    return apiClient.get<StockLevel[]>('/stock/levels');
  },

  stockIn: async (data: StockInData): Promise<StockTransaction> => {
    return apiClient.post<StockTransaction>('/stock/in', data);
  },

  stockOut: async (data: StockOutData): Promise<StockTransaction> => {
    return apiClient.post<StockTransaction>('/stock/out', data);
  },

  stockAdjustment: async (data: StockAdjustmentData): Promise<StockTransaction> => {
    return apiClient.post<StockTransaction>('/stock/adjustment', data);
  },

  getTransactions: async (params?: any): Promise<PaginatedResponse<StockTransaction>> => {
    return apiClient.get<PaginatedResponse<StockTransaction>>('/stock/transactions', params);
  },
};

