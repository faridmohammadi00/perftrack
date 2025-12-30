# PerfTrack

A React Native mobile app for monitoring and preventing performance degradation on smartphones over time.

## Screenshots

<div align="center">
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_35_17.png" alt="Dashboard" width="200" />
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_35_23.png" alt="History" width="200" />
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_35_28.png" alt="Diagnostics" width="200" />
</div>

<div align="center">
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_35_56.png" alt="Settings" width="200" />
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_36_01.png" alt="History Detail" width="200" />
  <img src="./assets/screenshots/Screenshot_2025-12-30_02_36_03.png" alt="Onboarding" width="200" />
</div>

## Features

- **Performance Benchmarking**: Custom lightweight benchmarks for CPU, RAM, Storage, and UI performance
- **Long-term Tracking**: Track performance trends over time with visual charts
- **Diagnostics**: Detect issues like thermal throttling, high memory usage, and battery problems
- **Smart Suggestions**: Personalized recommendations to improve device performance
- **Background Monitoring**: Automatic periodic benchmarks (configurable frequency)
- **Data Export**: Export benchmark data as CSV or PDF
- **Dark/Light Theme**: Automatic theme switching based on system preferences

## Tech Stack

- React Native with Expo
- Redux Toolkit for state management
- React Navigation (Bottom Tabs + Stack)
- React Native Paper for UI components
- Victory Native for charts
- AsyncStorage for local data persistence
- Expo Background Fetch for periodic tasks
- TypeScript for type safety

## Installation

1. Install dependencies:

```bash
yarn install
```

2. Start the development server:

```bash
expo start --dev-client
```

3. Run on your device:
   - For iOS: Press `i` in the terminal or scan QR code with Expo Go
   - For Android: Press `a` in the terminal or scan QR code with Expo Go

## Project Structure

```
src/
  components/       # Reusable UI components
  screens/          # Screen components
  store/            # Redux store and slices
  navigation/       # Navigation configuration
  utils/            # Utility functions (benchmarking, storage, i18n, etc.)
  services/         # Background tasks and initialization
  types/            # TypeScript type definitions
```

## Key Features Implementation

### Benchmarking

The app runs lightweight benchmarks:

- **CPU**: Fibonacci sequence computation
- **RAM**: Memory allocation and access
- **Storage**: Read/write speed tests
- **UI**: Render time measurement

### Background Tasks

Background fetch runs periodic benchmarks based on configured frequency (weekly/bi-weekly/monthly).

### Notifications

Alerts users when performance drops exceed the configured threshold (default 10%).

### Data Persistence

All benchmark results and settings are stored locally using AsyncStorage. No cloud sync unless user opts in.

## Requirements

- iOS 14+ or Android 10+
- Node.js 16+
- Expo CLI

## Development

Run tests:

```bash
yarn test
```

Build for production:

```bash
expo build:android
expo build:ios
```

## License

Private project - All rights reserved

---

**Author**
Farid Mohammadi
Mobile App Developer

GitHub: [@faridmohammadi00](https://github.com/faridmohammadi00)

Focus: Performance, reliability, secure client-side design
