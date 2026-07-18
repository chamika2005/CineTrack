# CineTrack 🎬

CineTrack is a premium, production-grade Movie Discovery and Watchlist mobile application built using **React Native**, **Expo (SDK 54)**, and **TypeScript**. 

Designed with a modern, glassmorphic dark-mode interface, CineTrack showcases best practices in mobile development, including structured type-safe components, custom hooks for REST API integration, global state management, and offline persistence.

---

## 🚀 Key Features

* **Cinematic Discoveries**: Interactive Home Screen featuring a horizontal trending movie carousel, category selectors (Genre Pills), and a responsive popular movie discovery grid.
* **Dynamic Details View**: Detailed pages displaying large backdrop headers, runtime, star ratings, release years, interactive genre badges, horizontal cast directories (with role names), and watchlists control.
* **Smart Search Engine**: A fully optimized Search Screen featuring text-clearing inputs and debounced search triggers (400ms delay) to prevent redundant API calls.
* **Offline Watchlist Cache**: Adding/removing items to watchlists uses state triggers synced instantly to the phone's memory via Zustand and AsyncStorage. Watchlists persist between app reloads.
* **Zero Setup Mode**: Features a robust dual-mode API service: functions instantly out-of-the-box using detailed mock movie listings with simulated network latencies, but dynamically shifts to live **TMDB REST API** fetches when a key is provided.

---

## 🛠️ Architecture & Tech Stack

* **Core Framework**: React Native & Expo (SDK 54)
* **Language**: TypeScript (100% type-safe compilation verified)
* **Routing**: Expo Router (file-based navigation stack)
* **State Management**: Zustand
* **Local Caching**: AsyncStorage
* **UI Elements**: Expo Symbols (Native SF Symbols on iOS, Material Symbols on Android/Web) & Expo Image (high-performance caching images)

---

## 📁 Code Structure

```
src/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Configures bottom tabs and icons (Home, Search, Watchlist)
│   │   ├── index.tsx        # Home Screen (Trending Carousel & Genre Discoveries)
│   │   ├── explore.tsx      # Search Screen (Debounced input & Grid results)
│   │   └── watchlist.tsx    # Watchlist Screen (Local persisted listing)
│   ├── movie/
│   │   └── [id].tsx         # Details Screen (Backdrops, Cast sliders, bookmark button)
│   └── _layout.tsx          # Root layout establishing Splash Screen and Stack routing
├── components/
│   ├── MovieCard.tsx        # Responsive scaling cards with rating badges
│   ├── SearchBar.tsx        # Styled TextInput with built-in clear triggers
│   ├── EmptyState.tsx       # Configurable illustration page for empty results/watchlists
│   └── ...                  # Default themed view & typography styling
├── hooks/
│   ├── use-movies.ts        # Custom data fetchers (Trending, Popular, Details, Search)
│   └── use-theme.ts         # Centralized hook for active light/dark color tokens
├── services/
│   ├── api.ts               # API Client (Handles TMDB REST API / Mock fallback)
│   └── mockData.ts          # High-resolution mock database fallback
├── store/
│   └── useWatchlistStore.ts # Zustand global store configured with AsyncStorage
└── types/
    ├── movie.ts             # Strict typing interfaces for Movies, Cast, and API responses
    └── css.d.ts             # CSS declaration configurations
```

---

## ⚙️ Setup & Installation

### Prerequisites
* **Node.js** (v18+)
* **npm** (v10+)
* **Expo Go** app installed on your physical mobile device (available on App Store and Google Play)

### Running Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/chamika2005/CineTrack.git
   cd CineTrack
   ```

2. **Install dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server**:
   ```bash
   npm run start
   ```

4. **Run on your device**:
   * Open the **Expo Go** app on your phone.
   * Scan the QR code displayed in your terminal.
   * The app will compile and load live on your phone.

---

## 🔑 Linking Live TMDB API (Optional)

If you would like to test the app using live, real-time movie databases instead of the mock data:
1. Obtain a free API key from [The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api).
2. Open `src/services/api.ts` on your computer.
3. Replace the empty `TMDB_API_KEY` string on line 6 with your secret key:
   ```typescript
   const TMDB_API_KEY = 'your_api_key_here';
   ```
4. Save the file. The application will instantly switch to fetching live movies, search queries, and details in real-time!
