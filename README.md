# Stock Management App

A comprehensive React Native mobile application for advanced stock/inventory management designed for small warehouses.

## Features

### Core Features
- **Authentication**: User login with role-based access control
- **Product Management**: Complete CRUD operations for products
- **Stock Management**: Stock in/out operations with transaction tracking
- **Barcode Scanning**: Quick product lookup using barcode scanning
- **Dashboard**: Overview with key metrics and quick actions
- **Transactions**: Complete transaction history
- **Reports**: Stock reports and analytics

### Technology Stack
- React Native (Expo)
- TypeScript
- React Navigation
- Context API for state management
- RESTful API integration
- Barcode scanning (expo-barcode-scanner)
- Charts for analytics

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

## Project Structure

```
stock-management-app/
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Screen components
│   ├── navigation/      # Navigation configuration
│   ├── services/        # API and service layer
│   ├── context/         # React Context providers
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   └── config/         # Configuration files
```

## API Integration

The app is configured to work with a RESTful API. Update the `API_BASE_URL` in `src/config/env.ts` to point to your backend API.

## Features Status

### ✅ Implemented
- Project structure and setup
- Authentication flow
- Product management (list, detail, create)
- Stock management (stock in/out)
- Barcode scanning
- Dashboard with statistics
- Transaction history
- Navigation structure
- UI components

### 🚧 Remaining Features
- Stock adjustments
- Categories management
- Suppliers management
- Advanced reports
- Stock alerts and notifications
- Data export
- Offline support

## License

This project is private and proprietary.

