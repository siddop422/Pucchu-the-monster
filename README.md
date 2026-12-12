# Pucchu the Monster

A multi-platform package for the 3D game currently stored in this repository: **The Gilded Hour — Last Call Brawl**.

The existing game has been retained. The root `index.html` is the browser entry point, and the project now includes packaging for Windows, Android and an offline-capable browser bundle.

## Platforms

- **Browser:** open `index.html`. The page first looks for a local Three.js copy, then falls back to the pinned CDN sources.
- **Windows:** a portable x64 `.exe` built with Electron.
- **Android:** an installable debug `.apk` built with Capacitor. It is suitable for sideloading; it is not a Play Store-signed release.
- **Offline HTML package:** the CI web artifact contains `index.html` plus a local Three.js module under `vendor/`.

## Controls

### PC
- `A` / `D` or arrow keys — move
- `J` — jab
- `K` — hook
- `L` — kick
- `U` — uppercut
- `Space` — bottle smash when the meter is full
- `Shift` — dash
- `S` / down arrow — block
- `Esc` or `P` — pause
- `M` — mute / unmute

### Mobile
- Left virtual joystick — move
- On-screen JAB, HOOK, KICK and UPPER buttons — attack
- SMASH — special attack when the meter is full
- BLOCK — hold to defend
- Pause and sound controls remain on screen

Touch detection supports coarse-pointer browsers and devices reporting touch points. Controls are resized for narrow and short screens and respect display safe areas.

## Build locally

Requires Node.js 24 or newer.

```bash
npm install
npm run build:web
```

Windows (run on Windows):

```bash
npm run build:windows
```

Android (requires Android SDK 37 and JDK 21):

```bash
npx cap add android
npm run build:android
```

## GitHub Actions

Every push to `main` and every manual workflow dispatch builds three downloadable artifacts:

1. `Pucchu-the-Monster-HTML`
2. `Pucchu-the-Monster-Windows-x64`
3. `Pucchu-the-Monster-Android-APK`

Find them under the repository's **Actions → Build Pucchu the Monster** workflow run.

## Notes

The game renders with WebGL and uses the locally bundled Three.js module in the packaged builds. Its procedural graphics and audio are retained. Android performance depends on the phone's GPU and WebView implementation; use the in-game Eco quality setting on lower-end devices.
