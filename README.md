# Kalavidara-Balaga (ಕಲಾವಿದರ ಬಳಗ)

**Karnataka's finest folk troupe booking platform.** 🎭

Connect directly with verified artists for Dollu Kunitha, Yakshagana, Veeragase, and more. Kalavidara-Balaga brings the rich cultural heritage of Karnataka to your doorstep by providing a seamless platform to discover and book traditional folk art troupes.

## ✨ Features

- **Direct Booking**: Connect directly with folk troupes without middle-men.
- **Verified Artists**: Every troupe is verified to ensure authentic cultural representation.
- **Troupe Details**: View extensive profiles, performance history, and available art forms for each troupe.
- **Saved Favorites**: Keep track of the troupes you love for future events.
- **Advanced Search**: Filter troupes by art form, location, and rating.
- **Mobile Responsive**: Fully optimized for a seamless experience on all devices.

## 🛠️ Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/guide/start/overview) (React + TanStack Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query/latest)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: Radix UI + Custom components (Shadcn-like architecture)
- **Build Tool**: Vite
- **Runtime**: [Bun](https://bun.sh/) (recommended)

## 📂 Project Structure

- `src/routes/`: File-based routing (TanStack Router).
- `src/components/`: Atomic UI components and layout wrappers.
- `src/data/`: Mock data for troupes and traditional art forms.
- `src/hooks/`: Custom React hooks for business logic.
- `src/styles.css`: Tailwind CSS v4 entry point.
- `src/server.ts`: SSR server entry point for TanStack Start.

## 🏁 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/) (v18+)
- [Git](https://git-scm.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd kalavidara-connect-main
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

### Development

Start the development server:
```bash
bun dev
# or
npm run dev
```

The app will be available at `http://localhost:3000`.

### Building for Production

To create an optimized production build:
```bash
bun run build
# or
npm run build
```

To preview the production build:
```bash
bun run preview
# or
npm run preview
```

## 📱 Android Build (Capacitor)

The project is configured with [Capacitor](https://capacitorjs.com/) to build a native Android APK.

### Prerequisites

- [Android Studio](https://developer.android.com/studio)
- [Java 17+](https://www.oracle.com/java/technologies/downloads/)
- Android SDK & Build Tools

### Building the APK

1. Build the web project:
   ```bash
   npm run build
   ```

2. Sync with Capacitor:
   ```bash
   npx cap sync
   ```

3. Build the APK via CLI:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```

The generated APK will be located at:
`android/app/build/outputs/apk/debug/app-debug.apk`

### Configuration

To point the APK to your live production URL (recommended for SSR), update `capacitor.config.ts`:

```typescript
server: {
  url: 'https://your-live-site.com',
  cleartext: true
}
```

## 🤝 Contributing

We welcome contributions to help preserve and promote Karnataka's folk arts! Please feel free to open issues or submit pull requests.

## 📄 License

MIT License
