import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

export const productSchema = yup.object().shape({
  name: yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  sku: yup.string().required('SKU is required'),
  unit: yup.string().required('Unit is required'),
  costPrice: yup.number().min(0, 'Cost price must be positive').required('Cost price is required'),
  sellingPrice: yup.number().min(0, 'Selling price must be positive').required('Selling price is required'),
  reorderLevel: yup.number().min(0, 'Reorder level must be positive').required('Reorder level is required'),
});

export const stockInSchema = yup.object().shape({
  productId: yup.string().required('Product is required'),
  quantity: yup.number().min(0.01, 'Quantity must be greater than 0').required('Quantity is required'),
});

export const stockOutSchema = yup.object().shape({
  productId: yup.string().required('Product is required'),
  quantity: yup.number().min(0.01, 'Quantity must be greater than 0').required('Quantity is required'),
});

