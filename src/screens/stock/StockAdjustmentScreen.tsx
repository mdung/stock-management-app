import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import { stockApi } from '../../services/api/stockApi';
import { productApi } from '../../services/api/productApi';
import { Product } from '../../types/product';
import { StockAdjustmentData } from '../../types/stock';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { colors, spacing } from '../../config/theme';
import { handleApiError } from '../../utils/errorHandler';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const adjustmentSchema = yup.object().shape({
  productId: yup.string().required('Product is required'),
  quantity: yup.number().required('Quantity is required'),
  reason: yup.string().required('Reason is required'),
});

export const StockAdjustmentScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  // @ts-ignore
  const productId = route.params?.productId;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(!!productId);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<StockAdjustmentData>({
    resolver: yupResolver(adjustmentSchema),
    defaultValues: {
      productId: productId || '',
      quantity: 0,
      reason: '',
    },
  });

  useEffect(() => {
    if (productId) {
      loadProduct();
      setValue('productId', productId);
    }
  }, [productId]);

  const loadProduct = async () => {
    try {
      const data = await productApi.getProduct(productId);
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: StockAdjustmentData) => {
    setSubmitting(true);
    setError(null);
    try {
      await stockApi.stockAdjustment(data);
      navigation.goBack();
    } catch (err: any) {
      setError(handleApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Stock Adjustment</Text>

        {product && (
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productSku}>SKU: {product.sku}</Text>
            <Text style={styles.currentStock}>
              Current Stock: {product.currentStock} {product.unit}
            </Text>
          </View>
        )}

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {!productId && (
          <Controller
            control={control}
            name="productId"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Product ID"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.productId?.message}
              />
            )}
          />
        )}

        <Controller
          control={control}
          name="quantity"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="New Quantity"
              value={value.toString()}
              onChangeText={(text) => onChange(parseFloat(text) || 0)}
              onBlur={onBlur}
              error={errors.quantity?.message}
              keyboardType="numeric"
            />
          )}
        />

        <Controller
          control={control}
          name="reason"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Reason *"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.reason?.message}
              placeholder="Enter reason for adjustment"
            />
          )}
        />

        <Controller
          control={control}
          name="notes"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Notes (Optional)"
              value={value || ''}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.notes?.message}
              multiline
            />
          )}
        />

        <Button
          title="Apply Adjustment"
          onPress={handleSubmit(onSubmit)}
          loading={submitting}
          style={styles.button}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  productInfo: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  productName: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  productSku: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  currentStock: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '600',
  },
  errorContainer: {
    backgroundColor: '#FFE5E5',
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
  },
  button: {
    marginTop: spacing.md,
  },
});

