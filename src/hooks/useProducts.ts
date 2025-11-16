import { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { productApi } from '../services/api/productApi';

export const useProducts = (autoFetch: boolean = true) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productApi.getProducts();
      setProducts(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (autoFetch) {
      fetchProducts();
    }
  }, []);

  return {
    products,
    loading,
    error,
    fetchProducts,
    refresh: fetchProducts,
  };
};

