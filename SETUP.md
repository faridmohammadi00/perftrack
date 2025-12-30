# Setup Instructions

## Prerequisites

- Node.js 16+ installed
- Yarn or npm package manager
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (for Mac) or Android Emulator, or a physical device with Expo Go app

## Initial Setup

1. **Install Dependencies**
   ```bash
   yarn install
   ```

2. **Create Required Assets**
   
   You need to create the following image assets in the `assets/` directory:
   - `icon.png` (1024x1024) - App icon
   - `splash.png` (1242x2436) - Splash screen
   - `adaptive-icon.png` (1024x1024) - Android adaptive icon
   - `favicon.png` (48x48) - Web favicon
   - `notification-icon.png` (96x96) - Notification icon

   You can use placeholder images for development, but production builds require proper assets.

3. **Start Development Server**
   ```bash
   expo start --dev-client
   ```

   Or for standard Expo Go:
   ```bash
   expo start
   ```

4. **Run on Device/Emulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on physical device

## Building for Production

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

## Testing

Run unit tests:
```bash
yarn test
```

## Project Structure

- `src/components/` - Reusable UI components
- `src/screens/` - Screen components
- `src/store/` - Redux store configuration
- `src/navigation/` - Navigation setup
- `src/utils/` - Utility functions
- `src/services/` - Background tasks and services
- `src/types/` - TypeScript type definitions

## Key Features

- Performance benchmarking (CPU, RAM, Storage, UI)
- Long-term trend tracking with charts
- Diagnostics and suggestions
- Background periodic benchmarks
- Data export (CSV/PDF)
- Multi-language support (English, Persian)
- Dark/Light theme

## Troubleshooting

### Metro bundler issues
```bash
expo start --clear
```

### Dependency conflicts
```bash
rm -rf node_modules
yarn install
```

### TypeScript errors
```bash
yarn tsc --noEmit
```

