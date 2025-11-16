import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { stockApi } from '../../services/api/stockApi';
import { StockTransaction } from '../../types/stock';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { colors, spacing, borderRadius } from '../../config/theme';
import { formatDateTime } from '../../utils/formatting';
import { STOCK_TRANSACTION_TYPES } from '../../utils/constants';

export const TransactionListScreen: React.FC = () => {
  const [transactions, setTransactions] = useState<StockTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const response = await stockApi.getTransactions();
      setTransactions(response.data);
    } catch (error) {
      console.error('Error loading transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transactions</Text>
      </View>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transactionCard}>
            <View style={styles.transactionHeader}>
              <Text style={styles.productName}>
                {item.product?.name || 'Unknown Product'}
              </Text>
              <Text style={styles.transactionType}>
                {STOCK_TRANSACTION_TYPES[item.type]}
              </Text>
            </View>
            <View style={styles.transactionDetails}>
              <Text style={styles.quantity}>
                Quantity: {item.quantity}
              </Text>
              <Text style={styles.date}>{formatDateTime(item.createdAt)}</Text>
            </View>
            {item.user && (
              <Text style={styles.user}>By: {item.user.name}</Text>
            )}
          </View>
        )}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={loadTransactions}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No transactions found</Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
  },
  list: {
    padding: spacing.md,
  },
  transactionCard: {
    backgroundColor: colors.white,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    flex: 1,
  },
  transactionType: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    backgroundColor: '#EFF6FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  transactionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  quantity: {
    fontSize: 14,
    color: colors.text,
    fontWeight: '500',
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  user: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  emptyContainer: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});

