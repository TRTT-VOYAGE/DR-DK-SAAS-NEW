# DiamondCut Flutter app

This directory contains the first Flutter application shell for DiamondCut.

## Current status

- Flutter application entry point and mobile editor shell: implemented in source.
- Five MVP actions are visible in the interface.
- Video import, preview, trim, text rendering, audio mixing and MP4 export: **NOT CONNECTED**.
- Automated Flutter tests: added, but **NOT RUN** in the authoring environment.
- Android/iOS builds and physical-device tests: **NOT TESTED**.

## Run locally

Install a supported Flutter SDK, then from this directory run:

```sh
flutter pub get
flutter analyze
flutter test
flutter run
```

No media is uploaded by this shell. The next child task is video import and preview behind a platform-specific media service boundary.

Do not present this shell as a working video editor or release candidate.
