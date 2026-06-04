# Quick Translate App

Quick Translate is a small Expo / React Native application for learning practical mobile app development. It demonstrates a focused translation workflow with clipboard support, simple language detection, loading states, and a mobile-first interface.

This repository is intended as an approachable open-source starter for beginners and non-specialist engineers who want to study how a working Expo app is structured.

## Features

- Paste text from the clipboard and translate it to Japanese.
- Write a Japanese reply and translate it to English or Simplified Chinese.
- Copy translated text back to the clipboard.
- Use a compact `App.tsx` entry point that is easy to inspect and modify.
- Build with Expo, React Native, TypeScript, and Expo libraries.

## Tech Stack

- Expo SDK 54
- React 19
- React Native 0.81
- TypeScript
- Expo Clipboard

## Requirements

- Node.js
- npm
- Expo-compatible development environment
- Expo Go, Android emulator, iOS simulator, or a browser for web testing

## Getting Started

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npm start
```

Then open the app with Expo Go, an Android emulator, an iOS simulator, or the web option shown by Expo.

## Available Scripts

```bash
npm start
npm run android
npm run ios
npm run web
npm run typecheck
```

## Project Structure

```text
quick-translate-app/
  App.tsx
  index.js
  app.json
  eas.json
  assets/images/
  components/
  constants/
  hooks/
  scripts/
```

## Privacy / Credentials Note

No environment variables are required by default. The current translation flow uses the public MyMemory translated.net endpoint directly from the client and does not include private API keys.

Do not commit API keys, access tokens, passwords, keystores, service account files, or private environment files. Use `.env.example` for placeholder names only if future features need configuration.

## Android Publishing

`ANDROID_PUBLISH_GUIDE.md` contains a generic Expo / EAS Android publishing checklist. Review `app.json` and store assets before publishing your own app.

## License

This project is released under the MIT License. See `LICENSE` for details.
