# ZLT-Manager

A React Native (Expo) app for managing ZLT S10G routers — monitor signal strength, lock LTE bands, and lock to specific cell towers.

## Features

- **Signal Monitoring** — Real-time SINR, RSRP, PCI, EARFCN, Band, and Cell ID display with auto-refresh
- **Band Locking** — Lock to specific LTE bands (B3, B28, B40, B41) or auto-select
- **Frequency & Tower Locking** — Lock to a specific PCI + EARFCN combination (triggers router reboot)
- **Credential Persistence** — Securely saves router credentials for quick reconnection
- **Input Validation** — IP address, PCI, and EARFCN validation with user-friendly error messages
- **Error Resilience** — Automatic backoff on repeated signal fetch failures

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start the Project

```bash
npx expo start          # Start Expo development server
npx expo start --android  # Launch Android emulator
npx expo start --ios      # Launch iOS simulator
npx expo start --web      # Start the web version
```

### 3. Lint the Code

```bash
pnpm run lint
```

## Project Structure

```
app/              — Expo Router screens
components/
  feature/        — LoginCard, SignalCard, BandLockCard, FrequencyLockCard
  ui/             — Button, Input, SignalMeter, StatusToast, DisconnectBanner, ErrorBoundary
hooks/            — useRouterConnection, useRouterActions, useSignalMonitor
services/         — RouterApiService, credentialStore
utils/            — Input validation
types/            — TypeScript interfaces
constants/        — Theme & color definitions
```

## Tech Stack

- **React Native** 0.79 + **Expo** 53
- **Expo Router** for file-based routing
- **Expo Secure Store** for credential persistence
- **TypeScript** with strict mode

## Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

## License

This project is private. For collaboration inquiries, please contact the author.
