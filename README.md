# Smart Garbage Bin App

A React Native app built with Expo that monitors garbage bin waste levels in real-time.

## Features

- Real-time waste level monitoring
- Visual bin fill indicator with color-coded status
- Alert notifications when bin is full
- Clean, modern UI design

## Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn
- Expo Go app on your mobile device

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with:
   - iOS: Camera app
   - Android: Expo Go app

## Running the App

- `npm start` - Start the Expo development server
- `npm run android` - Open on Android device/emulator
- `npm run ios` - Open on iOS simulator (macOS only)
- `npm run web` - Open in web browser

## Project Structure

```
.
├── App.tsx              # Main app entry point
├── screens/
│   └── HomeScreen.tsx   # Home screen with bin monitoring
├── app.json             # Expo configuration
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript configuration
```
