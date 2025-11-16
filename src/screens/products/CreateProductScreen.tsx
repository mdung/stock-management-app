import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigation } from '@react-navigation/native';
import { productApi } from '../../services/api/productApi';
import { CreateProductData } from '../../types/product';
import { productSchema } from '../../utils/validation';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { colors, spacing } from '../../config/theme';
import { handleApiError } from '../../utils/errorHandler';
import { STOCK_UNITS } from '../../utils/constants';

export const CreateProductScreen: React.FC = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateProductData>({
    resolver: yupResolver(productSchema),
    defaultValues: {
      name: '',
      sku: '',
      unit: 'Piece',
      costPrice: 0,
      sellingPrice: 0,
      reorderLevel: 0,
    },
  });

  const onSubmit = async (data: CreateProductData) => {
    setLoading(true);
    setError(null);
    try {
      await productApi.createProduct(data);
      navigation.goBack();
    } catch (err: any) {
      setError(handleApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Create Product</Text>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Product Name"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.name?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="sku"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="SKU"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.sku?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="unit"
          render={({ field: { onChange, value } }) => (
            <Input
              label="Unit"
              value={value}
              onChangeText={onChange}
              error={errors.unit?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="costPrice"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Cost Price"
              value={value.toString()}
              onChangeText={(text) => onChange(parseFloat(text) || 0)}
              onBlur={onBlur}
              error={errors.costPrice?.message}
              keyboardType="numeric"
            />
          )}
        />

        <Controller
          control={control}
          name="sellingPrice"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Selling Price"
              value={value.toString()}
              onChangeText={(text) => onChange(parseFloat(text) || 0)}
              onBlur={onBlur}
              error={errors.sellingPrice?.message}
              keyboardType="numeric"
            />
          )}
        />

        <Controller
          control={control}
          name="reorderLevel"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input
              label="Reorder Level"
              value={value.toString()}
              onChangeText={(text) => onChange(parseFloat(text) || 0)}
              onBlur={onBlur}
              error={errors.reorderLevel?.message}
              keyboardType="numeric"
            />
          )}
        />

        <Button
          title="Create Product"
          onPress={handleSubmit(onSubmit)}
          loading={loading}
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

