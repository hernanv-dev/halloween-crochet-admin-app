# Halloween Crochet — admin mobile app

**Author:** Hernán Vega ([LinkedIn](https://www.linkedin.com/in/hernan-vega-dev)) · **Store:** [halloweencrochet.com](https://www.halloweencrochet.com) · **Web platform:** [halloween-crochet-store](https://github.com/hernanv-dev/halloween-crochet-store)

A React Native (Expo) app to run a handmade crochet clothing business from a phone. It does everything the web admin panel does: orders, payments, inventory, workshop capacity, customers, products, promotions, income and expenses, and analytics. It talks to the same Express API as the [online store](https://github.com/hernanv-dev/halloween-crochet-store). I designed and built it on my own, and it's installed on Android through EAS builds.

> **About this repository.** The app manages a live business with real customers and payments, so the full source stays private. This repo is a showcase: it holds real files from the app that show how I build React Native screens and components, and leaves out the login, the session, the API client, the server address and the notification registration. I'm happy to walk through the full project in a technical interview.

<table>
  <tr>
    <td><img src="docs/screenshots/app-today.jpg" alt="Today screen" width="220"></td>
    <td><img src="docs/screenshots/app-orders.jpg" alt="Orders" width="220"></td>
    <td><img src="docs/screenshots/app-order-detail.jpg" alt="Order detail" width="220"></td>
    <td><img src="docs/screenshots/app-capacity.jpg" alt="Workshop capacity" width="220"></td>
  </tr>
  <tr>
    <td align="center"><b>Today:</b> what needs attention and the latest alerts</td>
    <td align="center"><b>Orders</b></td>
    <td align="center"><b>Order:</b> delivery window, items, yarn used and money</td>
    <td align="center"><b>Workshop capacity:</b> can the store keep its delivery promise?</td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/app-inventory.jpg" alt="Inventory" width="220"></td>
    <td><img src="docs/screenshots/app-analytics.jpg" alt="Analytics" width="220"></td>
    <td><img src="docs/screenshots/app-products.jpg" alt="Products" width="220"></td>
    <td></td>
  </tr>
  <tr>
    <td align="center"><b>Inventory:</b> yarn by color, minimums and purchases</td>
    <td align="center"><b>Analytics:</b> 10 tabs, hand-made charts</td>
    <td align="center"><b>Products</b></td>
    <td></td>
  </tr>
</table>

*Screenshots come from the app in use. Customer names, cities, money amounts and figures are blurred on purpose.*

## What it does

- **Today:** counters of what needs attention (orders to review, bank transfers to confirm, yarn to buy…), the workshop status and the latest alerts
- **Orders:** status changes, partial payments, size and color changes, and the yarn and hardware each order takes out of inventory
- **Bank transfers and chat orders:** confirm payments, register orders that come in by WhatsApp or Instagram
- **Customers:** one profile per customer, merged by ID, phone or email, with notes and purchase history
- **Products and images:** create and edit garments with photos from the camera or the gallery, colors, order in the store, categories, home banners and try-on photos
- **Inventory:** yarn, supplies, ready-to-ship pieces and material recipes per garment and size
- **Workshop capacity:** knitting hours in the queue vs. team hours, the delivery promise and the orders at risk
- **Coupons and promotions, income and expenses, analytics (10 tabs) and sales origin**
- **Push notifications** (Expo + Firebase Cloud Messaging) with a daily summary, quiet hours and per-alert settings
- **Fingerprint lock** and a list of active sessions to sign out a lost phone

## Tech stack

| | |
|---|---|
| Framework | React Native 0.88, Expo SDK 58, Expo Router (file-based navigation) |
| Device features | expo-local-authentication (fingerprint/PIN), expo-secure-store, expo-image-picker, expo-file-system |
| Notifications | expo-notifications + Firebase Cloud Messaging (FCM v1) |
| Delivery | EAS Build (Android APK) and EAS Update (over-the-air updates) |
| Backend | The store's Express + MySQL REST API, with a bearer token kept in the device's secure storage |

## Design decisions

1. **Screens exist only with a session.** Expo Router's `Stack.Protected` registers the panel's screens only while there's a session, and only the login screen without one ([`app/_layout.js`](app/_layout.js)).
2. **A long-lived session, protected on the device.** Admins don't have to log in every day, so the app asks for the fingerprint or the phone's PIN when it opens and after 5 minutes in the background, and turning that off also requires the fingerprint ([`BloqueoConHuella.js`](src/sesion/BloqueoConHuella.js)).
3. **No chart library.** Charts are plain Views with computed heights: negative values in red, "round" axis steps and tappable columns ([`GraficaDeColumnas.js`](src/componentes/GraficaDeColumnas.js), [`graficas.js`](src/utilidades/graficas.js)).
4. **Same results on every device.** Dates are computed in Colombia's time zone and numbers are formatted by hand instead of with `toLocaleString`, so Android, iPhone and the browser show the same thing ([`fechasColombia.js`](src/utilidades/fechasColombia.js), [`formato.js`](src/utilidades/formato.js)).
5. **A small set of reusable pieces.** One button with three styles, one bottom sheet for every short form (keyboard-safe, safe-area aware), one KPI component, and the brand colors in a single file.

## Files in this repository

| File | What it shows |
|---|---|
| [`app/_layout.js`](app/_layout.js) | Root layout: protected routes, session provider, fingerprint lock and notifications wired together |
| [`src/sesion/BloqueoConHuella.js`](src/sesion/BloqueoConHuella.js) | Biometric lock with `expo-local-authentication` and `AppState` |
| [`src/componentes/GraficaDeColumnas.js`](src/componentes/GraficaDeColumnas.js) | Bar chart built from Views, with accessibility labels |
| [`src/utilidades/graficas.js`](src/utilidades/graficas.js) | Axis scale and label spacing for the charts |
| [`src/componentes/Hoja.js`](src/componentes/Hoja.js) | Reusable bottom sheet for short forms |
| [`src/componentes/NumeroGrande.js`](src/componentes/NumeroGrande.js) | KPI card with comparison to the previous period |
| [`src/componentes/Boton.js`](src/componentes/Boton.js) | App-wide button with variants and loading state |
| [`src/componentes/MenuDeModulos.js`](src/componentes/MenuDeModulos.js) | The "whole panel" module menu |
| [`src/utilidades/fechasColombia.js`](src/utilidades/fechasColombia.js) | Time-zone-safe date handling |
| [`src/utilidades/formato.js`](src/utilidades/formato.js) | Currency, plurals and number formatting |
| [`src/constantes/colores.js`](src/constantes/colores.js) | Brand colors used across the app |
| [`package.json`](package.json) | Dependencies |

The code and its comments are in Spanish, the language the business works in. These files are excerpts: the screens, the API client and the session code aren't included, so the app won't run from this repo.

## License

All rights reserved. The code is shared only so it can be reviewed as part of my portfolio.
