# Quick Translate Android Publishing Guide

This guide outlines a generic Expo / EAS workflow for preparing an Android build. It intentionally avoids local machine paths, account identifiers, tokens, keystores, service account files, and Google Play credentials.

## Prerequisites

- Node.js and npm installed.
- Project dependencies installed with `npm install`.
- An Expo account for EAS Build.
- A Google Play Console developer account if you plan to publish on Google Play.

## Sign In To EAS

```bash
npx eas-cli login
```

Do not commit Expo tokens, passwords, or account-specific credentials.

## Configure The Expo Project

If this repository is forked or reused as a template, initialize it under your own Expo account:

```bash
npx eas-cli init
```

Review `app.json` before publishing. Update app name, package identifiers, icons, and store metadata for your own app.

## Build Android Artifacts

Preview APK:

```bash
npx eas-cli build --platform android --profile preview
```

Production AAB:

```bash
npx eas-cli build --platform android --profile production
```

Never commit generated APK or AAB files.

## Google Play Submission Checklist

Before submitting, prepare:

- App name and descriptions.
- App icon and feature graphic.
- Screenshots that you own or are allowed to publish.
- Privacy policy if required by your app behavior.
- Release notes.
- Content rating and data safety answers.

## Files That Must Stay Private

Do not commit:

- `.env` files containing secrets.
- Android keystores or signing keys.
- Google Play service account JSON files.
- Expo access tokens.
- Firebase, analytics, crash reporting, or API credentials.
- Generated APK, AAB, or native build output.

## Useful Links

- Expo: https://expo.dev
- EAS Build: https://docs.expo.dev/build/introduction/
- Google Play Console: https://play.google.com/console
