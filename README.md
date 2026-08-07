# SmartShop

SmartShop ist ein mobiles, offline-vorbereitetes Einkaufsgrundgerüst mit Tauri 2, React, TypeScript, Rust, SQLite und Material UI.

## Tech-Stack

- Tauri 2 mit Android-Projekt unter `src-tauri/gen/android`
- React, TypeScript im Strict Mode und Vite
- Material UI, React Router, Zustand und TanStack Query
- Rust-Backend mit Tauri Commands
- Lokale SQLite-Datei für Offline-Cache-Basisdaten
- Mock-Markt-/Angebotsdaten als Platzhalter für eine spätere marktguru-Anbindung

## Struktur

```text
src/
  app/
  components/
  features/
    home/
    search/
    offers/
    shopping-lists/
    stores/
    optimizer/
    price-history/
    profile/
  hooks/
  services/
  stores/
  theme/
  types/
  utils/
src-tauri/
  src/
    commands/
    database/
    services/
    models/
```

## Entwicklung

```bash
npm install
npm run dev
npm run build
npm run lint
npm run tauri:build
npm run android:build
```

Der aktuelle Stand implementiert bewusst nur das Grundgerüst und den Home-Screen. Die übrigen Features sind als Routen und Platzhalter vorbereitet.

## UI-Stand

Das Frontend nutzt ein dunkles, mobile-first Material-3-artiges Design mit Premium-Android-Anmutung. Wiederverwendbare UI-Bausteine wie `AppScaffold`, `SmartCard`, `OfferCard`, `SearchBar`, `CategoryGrid`, `StoreRow`, `ProductRow`, `PriceChartCard` und `ShoppingListItem` liegen unter `src/components/`.
