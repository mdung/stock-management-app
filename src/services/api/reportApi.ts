import { apiClient } from './client';

export interface DashboardStats {
  totalProducts: number;
  totalStockValue: number;
  lowStockCount: number;
  outOfStockCount: number;
  recentTransactions: number;
}

export const reportApi = {
  getDashboardStats: async (): Promise<DashboardStats> => {
    return apiClient.get<DashboardStats>('/reports/dashboard');
  },

  getStockReport: async (params?: any): Promise<any> => {
    return apiClient.get('/reports/stock', params);
  },

  getTransactionReport: async (params?: any): Promise<any> => {
    return apiClient.get('/reports/transactions', params);
  },
};

