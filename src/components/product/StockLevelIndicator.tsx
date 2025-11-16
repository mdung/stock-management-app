import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../config/theme';
import { getStockStatus } from '../../utils/formatting';
import { STOCK_STATUS_COLORS } from '../../utils/constants';

interface StockLevelIndicatorProps {
  currentStock: number;
  reorderLevel: number;
  unit: string;
}

export const StockLevelIndicator: React.FC<StockLevelIndicatorProps> = ({
  currentStock,
  reorderLevel,
  unit,
}) => {
  const status = getStockStatus(currentStock, reorderLevel);
  const statusColor = STOCK_STATUS_COLORS[status];

  return (
    <View style={styles.container}>
      <View style={styles.stockInfo}>
        <Text style={styles.stockValue}>
          {currentStock} {unit}
        </Text>
        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
      </View>
      <Text style={styles.reorderLevel}>
        Reorder: {reorderLevel} {unit}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  stockInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  stockValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginRight: spacing.sm,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  reorderLevel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
});

