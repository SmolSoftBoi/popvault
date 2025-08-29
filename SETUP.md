# PopVault Setup Guide

## Repository Structure

```
popvault/
├── .devcontainer/
│   └── devcontainer.json          # VS Code Dev Container config
├── apps/
│   └── web/                       # Next.js application
│       ├── app/                   # App Router pages
│       │   ├── (kiosk)/
│       │   │   └── page.tsx       # Kiosk mode page
│       │   ├── catalog/
│       │   │   └── [id]/
│       │   │       └── page.tsx   # 3D viewer page
│       │   ├── globals.css        # Global styles
│       │   ├── layout.tsx         # Root layout
│       │   ├── page.tsx           # Home page
│       │   └── sw-client.ts       # Service Worker registration
│       ├── components/
│       │   ├── ui/                # shadcn/ui components
│       │   │   ├── button.tsx
│       │   │   ├── card.tsx
│       │   │   └── dialog.tsx
│       │   ├── KioskToggle.tsx    # Kiosk mode toggle
│       │   └── ReorderGrid.tsx    # Drag-and-drop grid
│       ├── lib/
│       │   ├── 3d/
│       │   │   └── Model.tsx      # 3D model component
│       │   ├── db/
│       │   │   ├── init.ts        # Database initialization
│       │   │   ├── replicate.ts   # CouchDB replication
│       │   │   └── schemas.ts     # RxDB schemas
│       │   ├── sw/
│       │   │   └── workbox.ts     # Service Worker source
│       │   ├── kiosk.ts           # Kiosk utilities
│       │   └── utils.ts           # Utility functions
│       ├── public/
│       │   ├── icons/             # PWA icons
│       │   ├── models/            # 3D model files
│       │   └── manifest.webmanifest
│       ├── scripts/
│       │   └── build-sw.js        # Service Worker build script
│       ├── tests/
│       │   └── smoke.spec.ts      # Playwright tests
│       ├── .eslintrc.json         # ESLint config
│       ├── next.config.js         # Next.js config
│       ├── package.json           # Dependencies
│       ├── playwright.config.ts   # Playwright config
│       ├── postcss.config.js      # PostCSS config
│       ├── tailwind.config.js     # Tailwind config
│       └── tsconfig.json          # TypeScript config
├── docker-compose.dev.yml         # Development services
├── package.json                   # Workspace root
├── README.md                      # Project documentation
└── LICENSE                        # MIT license
```

## Step-by-Step Setup Instructions

### Prerequisites

- **Mac**: macOS 10.15+ with Xcode Command Line Tools
- **iPad**: iOS 14+ with Safari
- **VS Code**: Latest version with Dev Containers extension
- **Docker**: Desktop for Mac (for CouchDB)

### 1. Development Environment Setup (Mac)

#### Option A: Dev Containers (Recommended)

1. **Clone and Open Repository**
   ```bash
   git clone <repository-url>
   cd popvault
   code .
   ```

2. **Install Dev Containers Extension**
   - Open VS Code
   - Go to Extensions (Cmd+Shift+X)
   - Search for "Dev Containers"
   - Install the extension by Microsoft

3. **Reopen in Container**
   - Press `Cmd+Shift+P` to open command palette
   - Type "Dev Containers: Reopen in Container"
   - Select the option and wait for container to build

4. **Set Environment Variables**
   ```bash
   cp .env.example .env
   ```

5. **Start Development**
   ```bash
   yarn dev
   ```

#### Option B: Local Development

1. **Install Node.js 22+**
   ```bash
   # Using Homebrew
   brew install node@22
   
   # Or download from nodejs.org
   ```

2. **Install Yarn**
   ```bash
   npm install -g yarn
   ```

3. **Start CouchDB**
   ```bash
   docker run -d --name couchdb -p 5984:5984 couchdb:3
   ```

4. **Install Dependencies**
   ```bash
   yarn install
   ```

5. **Set Environment Variables**
   ```bash
   cp .env.example .env
   ```

6. **Start Development**
   ```bash
   yarn dev
   ```

### 2. iPad PWA Installation

#### Method 1: Local Network Access

1. **Find Your Mac's IP Address**
   ```bash
   ifconfig | grep "inet " | grep -v 127.0.0.1
   ```

2. **Access App on iPad**
   - Open Safari on iPad
   - Navigate to `http://YOUR_MAC_IP:3000`
   - Example: `http://192.168.1.100:3000`

3. **Add to Home Screen**
   - Tap the Share button (square with arrow)
   - Select "Add to Home Screen"
   - Choose a name (e.g., "PopVault")
   - Tap "Add"

#### Method 2: Ngrok Tunnel (External Access)

1. **Install Ngrok**
   ```bash
   # On Mac
   brew install ngrok
   ```

2. **Create Tunnel**
   ```bash
   ngrok http 3000
   ```

3. **Access on iPad**
   - Copy the ngrok URL (e.g., `https://abc123.ngrok.io`)
   - Open Safari on iPad
   - Navigate to the URL
   - Add to Home Screen as above

### 3. Kiosk Mode Setup

#### iPad Guided Access

1. **Enable Guided Access**
   - Go to Settings > Accessibility > Guided Access
   - Turn on Guided Access
   - Set a passcode

2. **Configure App Restrictions**
   - Open PopVault in Safari
   - Triple-click home button (or side button on newer iPads)
   - Select "Start" to enable Guided Access
   - Configure restrictions as needed

#### App Kiosk Mode

1. **Enable Kiosk Mode**
   - Open PopVault
   - Tap "Kiosk Mode" button
   - Or add `?kiosk=1` to URL

2. **Exit Kiosk Mode**
   - Tap "Exit Kiosk" button
   - Enter PIN (default: `1234`)
   - Or use Guided Access triple-click

### 4. Adding 3D Models

1. **Prepare GLB Files**
   - Export 3D models as GLB format
   - Keep file sizes under 10MB for optimal performance
   - Place files in `apps/web/public/models/`

2. **Add USDZ Files (Optional)**
   - Create USDZ files for AR support
   - Use Reality Composer or similar tools
   - Place in same directory as GLB files

3. **Update Database**
   ```javascript
   // Example item structure
   {
     id: 'my-model-1',
     title: 'My 3D Model',
     series: 'My Collection',
     number: '001',
     glbUrl: '/models/my-model.glb',
     usdzUrl: '/models/my-model.usdz', // optional
     tags: ['custom', '3d'],
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString()
   }
   ```

### 5. Testing

#### Run Playwright Tests
```bash
# Run all tests
yarn test:e2e

# Run specific browser
yarn test:e2e --project=webkit

# Run with UI
yarn test:e2e --ui
```

#### Manual Testing Checklist

- [ ] Home page loads with grid
- [ ] Demo item displays correctly
- [ ] 3D viewer opens and loads model
- [ ] Drag and drop reordering works
- [ ] Kiosk mode toggles correctly
- [ ] PIN protection works
- [ ] PWA installs on iPad
- [ ] Offline functionality works
- [ ] CouchDB replication syncs data

### 6. Production Deployment

#### Build for Production
```bash
yarn build
```

#### Deploy Options

1. **Vercel (Recommended)**
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Connect GitHub repository
   - Set build command: `yarn build`
   - Set publish directory: `apps/web/.next`

3. **Docker**
   ```bash
   docker build -t popvault .
   docker run -p 3000:3000 popvault
   ```

### 7. Troubleshooting

#### Common Issues

**CouchDB Connection Failed**
- Check if Docker container is running: `docker ps`
- Verify credentials in `.env` file
- App continues offline if CouchDB unavailable

**3D Models Not Loading**
- Ensure GLB files are in correct directory
- Check browser console for errors
- Verify file permissions

**PWA Not Installing**
- Ensure HTTPS is enabled (required for PWA)
- Check manifest.webmanifest file
- Verify service worker registration

**Kiosk Mode Issues**
- Test on physical iPad device (simulator limitations)
- Check PIN configuration in environment variables
- Verify wake lock permissions

#### Debug Commands

```bash
# Check CouchDB status
curl http://localhost:5984/

# View service worker logs
# Open DevTools > Application > Service Workers

# Check IndexedDB
# Open DevTools > Application > Storage > IndexedDB

# Test offline functionality
# DevTools > Network > Offline
```

### 8. Performance Optimization

#### For Large Collections

1. **Implement Pagination**
   - Load items in chunks
   - Use virtual scrolling for large grids

2. **Optimize 3D Models**
   - Compress GLB files
   - Use LOD (Level of Detail) models
   - Implement progressive loading

3. **Cache Strategy**
   - Adjust service worker cache sizes
   - Implement background sync for data
   - Use CDN for static assets

### 9. Security Considerations

1. **PIN Protection**
   - Change default PIN in production
   - Implement rate limiting for PIN attempts
   - Consider biometric authentication

2. **Data Privacy**
   - Encrypt sensitive data in IndexedDB
   - Implement proper CORS policies
   - Use HTTPS in production

3. **Content Security**
   - Validate 3D model files
   - Implement file size limits
   - Scan for malicious content

---

## Quick Reference

### URLs
- **Development**: `http://localhost:3000`
- **CouchDB**: `http://localhost:5984`
- **Kiosk Mode**: `http://localhost:3000?kiosk=1`

### Default Credentials
- **Kiosk PIN**: `1234`
- **CouchDB**: `admin/adminpass`

### Key Commands
```bash
yarn dev          # Start development
yarn build        # Build for production
yarn test:e2e     # Run tests
yarn typecheck    # Type checking
```

### Environment Variables
```bash
COUCHDB_URL=http://admin:adminpass@localhost:5984
NEXT_PUBLIC_KIOSK_PIN=1234
```

---

**Need Help?** Check the main README.md for detailed documentation and troubleshooting guides.