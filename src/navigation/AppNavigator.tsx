import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { AuthNavigator } from './AuthNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { ProductDetailScreen } from '../screens/products/ProductDetailScreen';
import { CreateProductScreen } from '../screens/products/CreateProductScreen';
import { StockInScreen } from '../screens/stock/StockInScreen';
import { StockOutScreen } from '../screens/stock/StockOutScreen';
import { StockAdjustmentScreen } from '../screens/stock/StockAdjustmentScreen';
import { ScanScreen } from '../screens/scan/ScanScreen';
import { CategoryListScreen } from '../screens/categories/CategoryListScreen';
import { CreateCategoryScreen } from '../screens/categories/CreateCategoryScreen';
import { SupplierListScreen } from '../screens/suppliers/SupplierListScreen';
import { CreateSupplierScreen } from '../screens/suppliers/CreateSupplierScreen';
import { useAuth } from '../context/AuthContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={MainTabNavigator} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
            <Stack.Screen name="CreateProduct" component={CreateProductScreen} />
            <Stack.Screen name="StockIn" component={StockInScreen} />
            <Stack.Screen name="StockOut" component={StockOutScreen} />
            <Stack.Screen name="StockAdjustment" component={StockAdjustmentScreen} />
            <Stack.Screen name="Scan" component={ScanScreen} />
            <Stack.Screen name="CategoryList" component={CategoryListScreen} />
            <Stack.Screen name="CreateCategory" component={CreateCategoryScreen} />
            <Stack.Screen name="SupplierList" component={SupplierListScreen} />
            <Stack.Screen name="CreateSupplier" component={CreateSupplierScreen} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

