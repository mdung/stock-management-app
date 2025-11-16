import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { productApi } from '../../services/api/productApi';
import { Product } from '../../types/product';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { StockLevelIndicator } from '../../components/product/StockLevelIndicator';
import { Button } from '../../components/common/Button';
import { colors, spacing } from '../../config/theme';
import { formatCurrency } from '../../utils/formatting';

export const ProductDetailScreen: React.FC = () => {
  const route = useRoute();
  const navigation = useNavigation();
  // @ts-ignore
  const { productId } = route.params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProduct();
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

  if (loading || !product) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.sku}>SKU: {product.sku}</Text>

        <StockLevelIndicator
          currentStock={product.currentStock}
          reorderLevel={product.reorderLevel}
          unit={product.unit}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Product Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Cost Price:</Text>
            <Text style={styles.detailValue}>{formatCurrency(product.costPrice)}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Selling Price:</Text>
            <Text style={styles.detailValue}>{formatCurrency(product.sellingPrice)}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Stock Value:</Text>
            <Text style={styles.detailValue}>{formatCurrency(product.stockValue)}</Text>
          </View>
          {product.category && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Category:</Text>
              <Text style={styles.detailValue}>{product.category.name}</Text>
            </View>
          )}
          {product.supplier && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Supplier:</Text>
              <Text style={styles.detailValue}>{product.supplier.name}</Text>
            </View>
          )}
        </View>

        {product.description && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Button
            title="Stock In"
            onPress={() => {
              // @ts-ignore
              navigation.navigate('StockIn', { productId: product.id });
            }}
            style={styles.actionButton}
          />
          <Button
            title="Stock Out"
            onPress={() => {
              // @ts-ignore
              navigation.navigate('StockOut', { productId: product.id });
            }}
            variant="outline"
            style={styles.actionButton}
          />
        </View>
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
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sku: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  section: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  description: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
  actions: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  actionButton: {
    marginBottom: spacing.sm,
  },
});

