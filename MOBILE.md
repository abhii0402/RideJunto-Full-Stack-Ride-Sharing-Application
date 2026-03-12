# RideJunto Mobile (Capacitor)

This repo is a Vite + React web app packaged as a native app with Capacitor.

## Android

1. Build the web app (outputs `dist/`):
   - `npm.cmd run build`
2. Sync/copy web assets into the native project:
   - `npx.cmd cap sync android`
3. Open Android Studio:
   - `npx.cmd cap open android`

The native Android project lives in `android/`.

## iOS

iOS builds require macOS + Xcode:
- `npx cap add ios`
- `npx cap sync ios`
- `npx cap open ios`

## Notes

- `vite.config.js` uses `base: './'` so assets resolve correctly inside the Capacitor WebView (`file://`).

