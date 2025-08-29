# PopVault - iPad-First 3D Catalogue PWA

A production-ready Progressive Web App (PWA) designed specifically for iPad, featuring a 3D catalogue with kiosk mode, offline-first functionality, and touch-friendly interface.

## Features

- **3D Catalogue**: View 3D models using react-three-fiber with GLB/USDZ support
- **Rearrangeable Grid**: Touch-friendly drag-and-drop grid with persistent ordering
- **Kiosk Mode**: Secure display mode with PIN protection and wake lock
- **Offline-First**: Local data storage with RxDB and CouchDB replication
- **PWA**: Installable app with service worker for offline functionality
- **iPad Optimized**: Touch-friendly UI with proper viewport and gesture handling

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **3D Rendering**: react-three-fiber + drei
- **Drag & Drop**: dnd-kit (touch-friendly)
- **Database**: RxDB (IndexedDB) + CouchDB replication
- **PWA**: Workbox service worker
- **UI Components**: shadcn/ui + Radix UI
- **Testing**: Playwright e2e tests
- **Development**: Dev Containers + Docker Compose

## Quick Start

### Using Dev Containers (Recommended)

1. **Open in VS Code**
   ```bash
   code .
   ```

2. **Reopen in Container**
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Select "Dev Containers: Reopen in Container"
   - Wait for the container to build and start

3. **Set up environment**
   ```bash
   cp .env.example .env
   ```

4. **Start development**
   ```bash
   yarn dev
   ```

The app will be available at `http://localhost:3000` and CouchDB at `http://localhost:5984`.

### Manual Setup

1. **Prerequisites**
   - Node.js 22+
   - Yarn
   - Docker (for CouchDB)

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start CouchDB**
   ```bash
   docker run -d --name couchdb -p 5984:5984 couchdb:3
   ```

4. **Set up environment**
   ```bash
   cp .env.example .env
   ```

5. **Start development**
   ```bash
   yarn dev
   ```

## Project Structure

```
popvault/
├── apps/web/                    # Next.js application
│   ├── app/                     # App Router pages
│   │   ├── (kiosk)/            # Kiosk mode route
│   │   ├── catalog/[id]/       # 3D viewer pages
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── ReorderGrid.tsx     # Drag-and-drop grid
│   │   └── KioskToggle.tsx     # Kiosk mode toggle
│   ├── lib/                    # Utilities and configurations
│   │   ├── db/                 # Database schemas and setup
│   │   ├── 3d/                 # 3D model components
│   │   ├── sw/                 # Service worker
│   │   └── kiosk.ts            # Kiosk mode utilities
│   ├── public/                 # Static assets
│   │   ├── models/             # 3D model files
│   │   ├── icons/              # PWA icons
│   │   └── manifest.webmanifest
│   └── tests/                  # Playwright tests
├── .devcontainer/              # Dev Container configuration
├── docker-compose.dev.yml      # Development services
└── README.md
```

## Usage

### Adding 3D Models

1. **Place GLB files** in `apps/web/public/models/`
2. **Add USDZ files** for AR support (optional)
3. **Update database** with new item records

### Kiosk Mode

- **Enable**: Click "Kiosk Mode" button or add `?kiosk=1` to URL
- **Exit**: Requires PIN (default: `1234`)
- **Features**: 
  - Full-screen display
  - Wake lock to prevent sleep
  - Disabled text selection
  - Auto-rotate 3D models

### iPad PWA Installation

1. **Open Safari** on iPad
2. **Navigate** to the app URL
3. **Tap Share** button
4. **Select "Add to Home Screen"**
5. **Launch** from home screen

### Guided Access (Kiosk Mode)

1. **Enable Guided Access** in iPad Settings
2. **Triple-click** home button or side button
3. **Select app** and configure restrictions
4. **Start Guided Access**

## Environment Variables

```bash
# CouchDB Configuration
COUCHDB_URL=http://admin:adminpass@localhost:5984
COUCHDB_DB_ITEMS=items
COUCHDB_DB_LAYOUTS=layouts
COUCHDB_DB_SETTINGS=settings

# App Configuration
NEXT_PUBLIC_APP_NAME=PopVault
NEXT_PUBLIC_KIOSK_PIN=1234
```

## Development

### Available Scripts

```bash
yarn dev          # Start development server
yarn build        # Build for production
yarn start        # Start production server
yarn typecheck    # TypeScript type checking
yarn test:e2e     # Run Playwright tests
```

### Database Management

The app uses RxDB with IndexedDB for local storage and CouchDB for replication:

- **Local**: Data is stored in browser's IndexedDB
- **Sync**: Automatic replication with CouchDB when online
- **Offline**: Full functionality without network connection

### Service Worker

The PWA includes a comprehensive service worker with:

- **Cache Strategies**: Different strategies for different asset types
- **Background Sync**: Retry failed requests when online
- **Offline Support**: Cached assets for offline use

## Testing

### Run Tests

```bash
# Run all tests
yarn test:e2e

# Run specific browser
yarn test:e2e --project=chromium

# Run with UI
yarn test:e2e --ui
```

### Test Coverage

- **Smoke Tests**: Basic functionality verification
- **Kiosk Mode**: PIN protection and UI changes
- **3D Viewer**: Model loading and interaction
- **Offline Mode**: Service worker functionality
- **Drag & Drop**: Grid reordering persistence

## Deployment

### Production Build

```bash
yarn build
```

### Docker Deployment

```bash
# Build image
docker build -t popvault .

# Run container
docker run -p 3000:3000 popvault
```

### PWA Deployment

1. **Build** the application
2. **Deploy** to HTTPS-enabled hosting
3. **Verify** service worker registration
4. **Test** PWA installation

## Troubleshooting

### Common Issues

1. **CouchDB Connection Failed**
   - Check if CouchDB is running
   - Verify credentials in `.env`
   - App continues offline if CouchDB unavailable

2. **3D Models Not Loading**
   - Ensure GLB files are in `public/models/`
   - Check file permissions
   - Verify model URLs in database

3. **PWA Not Installing**
   - Ensure HTTPS is enabled
   - Check manifest.webmanifest
   - Verify service worker registration

4. **Kiosk Mode Issues**
   - Check PIN configuration
   - Verify wake lock permissions
   - Test on physical iPad device

## Contributing

1. **Fork** the repository
2. **Create** a feature branch
3. **Make** your changes
4. **Add** tests for new functionality
5. **Submit** a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

For issues and questions:

1. **Check** the troubleshooting section
2. **Search** existing issues
3. **Create** a new issue with details

---

Built with ❤️ for iPad users who love 3D content.
