export const STOCK_UNITS = [
  'Piece',
  'Box',
  'Pack',
  'Kg',
  'Gram',
  'Liter',
  'Meter',
  'Unit',
] as const;

export const STOCK_TRANSACTION_TYPES = {
  in: 'Stock In',
  out: 'Stock Out',
  adjustment: 'Adjustment',
  transfer: 'Transfer',
  return_supplier: 'Return to Supplier',
  return_customer: 'Return from Customer',
} as const;

export const USER_ROLES = {
  admin: 'Admin',
  manager: 'Manager',
  staff: 'Staff',
  viewer: 'Viewer',
} as const;

export const STOCK_STATUS_COLORS = {
  in_stock: '#10B981',
  low_stock: '#F59E0B',
  out_of_stock: '#EF4444',
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const LOW_STOCK_THRESHOLD = 10; // percentage

