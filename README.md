# 📱 Mobile dApp Testing with Appium

[![Appium Tests](https://github.com/mudassir444/Mobile-dApp-Testing-Appium/actions/workflows/appium-tests.yml/badge.svg)](https://github.com/mudassir444/Mobile-dApp-Testing-Appium/actions)
[![Appium](https://img.shields.io/badge/Appium-2.5+-blue)](https://appium.io/)
[![WebdriverIO](https://img.shields.io/badge/WebdriverIO-8.0+-orange)](https://webdriver.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Automated mobile testing for a crypto wallet dApp on iOS and Android.** Uses Appium 2, WebdriverIO, and Page Object Model (POM) to validate wallet creation, seed phrase backup, biometric auth, and token transfers.

---

## 📋 Table of Contents
- [Overview](#overview)
- [Project Structure](#project-structure)
- [Test Suites](#test-suites)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [CI/CD](#cicd)

---

## 🔍 Overview

Cross-platform (iOS/Android) mobile test automation framework covering:

| Area | What's Tested |
|------|--------------|
| **Wallet Creation** | Onboarding flow, password setup, seed phrase generation & verification |
| **Seed Phrase** | Grid display, blur/reveal, clipboard copy, wrong word error handling |
| **Security** | PIN lock, biometric auth (TouchID/Fingerprint), Auto-lock, lockout states |
| **Transfers** | ETH sending, pending states, fee display, recipient validation, QR scanner |
| **E2E Golden Paths** | Create → Backup → Send, Import → Biometric → Balance |

---

## 📁 Project Structure

```text
Mobile-dApp-Testing-Appium/
├── tests/
│   ├── wallet/
│   │   ├── wallet-creation.spec.js   (7 tests)
│   │   └── seed-phrase.spec.js       (8 tests)
│   ├── security/
│   │   └── biometric-auth.spec.js    (8 tests)
│   ├── transfers/
│   │   └── token-transfer.spec.js    (9 tests)
│   └── e2e/
│       └── full-wallet-flow.spec.js  (3 tests)
├── pages/                            # Cross-platform POM via accessibility IDs
│   ├── BasePage.js
│   ├── OnboardingPage.js
│   ├── WalletPage.js
│   ├── TransferPage.js
│   └── SecurityPage.js
├── config/
│   ├── caps.config.js                # Shared WebdriverIO caps
│   ├── wdio.android.conf.js          # UiAutomator2 config
│   └── wdio.ios.conf.js              # XCUITest config
├── helpers/
│   └── web3.helper.js
├── data/
│   └── test-data.js
├── .github/workflows/
│   └── appium-tests.yml              # Multi-OS CI/CD
└── package.json
```

---

## 🧪 Test Suites

| Category | Tests | Description |
|----------|-------|-------------|
| Wallet Creation | 7 | Onboarding, passwords, creation flow |
| Seed Phrase | 8 | Backup, verification, security, UI |
| Transfers | 9 | Sending process, limits, UI states |
| Security | 8 | PIN, biometrics, timeouts |
| E2E | 3 | Full user lifecycles |
| **Total** | **35** | |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- Appium 2 (`npm i -g appium`)
- Appium Drivers:
  - `appium driver install xcuitest` (Mac only)
  - `appium driver install uiautomator2`
- Android Studio / Xcode

### Installation

```bash
git clone https://github.com/mudassir444/Mobile-dApp-Testing-Appium.git
cd Mobile-dApp-Testing-Appium
npm install
cp .env.example .env
# Edit .env to set your device IDs and app paths
```

---

## 🧪 Running Tests

Start Appium server first:
```bash
npm run appium:start
```

Run tests in another terminal:
```bash
# Android
npm run test:android
npm run test:android:wallet
npm run test:android:transfers

# iOS
npm run test:ios
npm run test:ios:e2e
```

Generate and view Allure report:
```bash
npx allure generate allure-results --clean
npx allure open
```

---

## 👤 Author

**mudassir444** — Mobile & Web3 Test Automation Engineer
