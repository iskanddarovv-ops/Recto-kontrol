# RESTO CONTROL — integrated Android offline POS project

This is the consolidated React + Vite + Capacitor project for RESTO CONTROL. The interface is Uzbek-first, uses UZS, and stores working data locally in IndexedDB (with a localStorage fallback).

## Android APK build from a phone using GitHub

1. Download and extract this ZIP on your phone.
2. In your GitHub repository, upload the **contents** of the `RESTO-CONTROL` folder (not the ZIP archive itself) to the repository root.
3. Open **Actions → Build RESTO CONTROL APK → Run workflow**.
4. When the workflow finishes, open its run, find **Artifacts**, and download `RESTO-CONTROL-APK`.
5. Extract the artifact and install `app-debug.apk` on Android.

## Included project areas

- Table/room management, table status, reservation and cancellation.
- Product and category management, piece/kg units, decimal quantities and drink variants.
- Order editing, product search and saved reusable preset/komplekt lists.
- Checkout with leftover item deductions, extra percentage and split cash/card payments.
- Card receipt image attachment, sale history and payment history.
- Daily/weekly/monthly/custom period reports, product totals, leftovers and print/PDF flow.
- Action history, VIP screen, local backup and restore, settings.
- GitHub Actions workflow to build an Android debug APK.

## Important deployment notes

- This is a consolidated implementation build, not a certified or device-verified commercial release. Some requirements still need real-device acceptance and refinement; do not treat the presence of a screen as proof that every edge case is complete.
- The GitHub workflow creates a **debug APK**. A customer release needs a persistent release signing key and secure owner-secret setup. Keep signing credentials private and never put them in a public repository or chat.
- Offline-only password protection cannot be made tamper-proof. For commercial distribution, replace demo activation policy with a secure owner-controlled mechanism and add date/tamper protections.
- The current local data layer uses IndexedDB with fallback, not a native SQLite database. Back up before upgrades or device changes.
- Do not uninstall an existing installation or replace its signing key before backing up its data.

## Development commands

```bash
npm install
npm run build
npx cap add android
npx cap sync android
```

Node.js 22 and Java 21 are used by the GitHub Actions workflow.
