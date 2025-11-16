export type StockTransactionType = 'in' | 'out' | 'adjustment' | 'transfer' | 'return_supplier' | 'return_customer';

export interface StockTransaction {
  id: string;
  productId: string;
  product?: {
    id: string;
    name: string;
    sku: string;
  };
  type: StockTransactionType;
  quantity: number;
  reference?: string;
  notes?: string;
  userId: string;
  user?: {
    id: string;
    name: string;
  };
  createdAt: string;
}

export interface StockLevel {
  productId: string;
  product?: {
    id: string;
    name: string;
    sku: string;
  };
  quantity: number;
  lastUpdated: string;
}

export interface StockInData {
  productId: string;
  quantity: number;
  reference?: string;
  notes?: string;
}

export interface StockOutData {
  productId: string;
  quantity: number;
  reference?: string;
  notes?: string;
}

export interface StockAdjustmentData {
  productId: string;
  quantity: number;
  reason: string;
  notes?: string;
}

