export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode?: string;
  categoryId?: string;
  category?: {
    id: string;
    name: string;
  };
  unit: string;
  costPrice: number;
  sellingPrice: number;
  reorderLevel: number;
  currentStock: number;
  stockValue: number;
  supplierId?: string;
  supplier?: {
    id: string;
    name: string;
  };
  description?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  name: string;
  sku: string;
  barcode?: string;
  categoryId?: string;
  unit: string;
  costPrice: number;
  sellingPrice: number;
  reorderLevel: number;
  supplierId?: string;
  description?: string;
  image?: string;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

