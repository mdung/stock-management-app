import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Products: undefined;
  Transactions: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  ProductDetail: { productId: string };
  CreateProduct: undefined;
  StockIn: { productId?: string };
  StockOut: { productId?: string };
  StockAdjustment: { productId?: string };
  Scan: undefined;
  CategoryList: undefined;
  CreateCategory: undefined;
  SupplierList: undefined;
  CreateSupplier: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}

