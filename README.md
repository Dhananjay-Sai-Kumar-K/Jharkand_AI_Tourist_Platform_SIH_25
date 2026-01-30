# Jharkhand AI Tourist Platform (SIH 2025)

A state-of-the-art AI-driven tourism ecosystem for Jharkhand, integrating Generative AI, Blockchain-verified heritage, and Hyper-Sense geospatial intelligence.

## 🌟 Key Features

### 1. Neural Trip Planner
- **AI-Generative Itineraries**: Custom multi-day travel paths woven using Gemini 1.5 Flash.
- **Dynamic Recalibration**: Real-time updates for weather, seasonal events, and local connectivity.
- **Smart Fallback**: Integrated localized intelligence engine for zero-downtime offline planning.

### 2. Geospatial Matrix (Trip Maps)
- **Topological Grids**: Interactive maps with daily and unified path rendering.
- **Tourist Density Heatmaps**: Real-time visualization of site popularity.
- **Transport Overlay**: Integrated public transport and rail network dynamics.
- **Sync My Presence**: Precision geolocation and "Current Presence" tracking.

### 3. Hyper-Sense VR Previews
- **Immersive 360° Portals**: WebXR-based virtual exploration of key sites like Betla National Park and Netarhat.
- **sacred echoes**: Integrated cultural narratives within the VR experience.

### 4. Heritage Ledger (Blockchain)
- **Immutable Proof**: Certificates for local artisans and guides anchored to a simulated blockchain (Polygon/Hyperledger patterns).
- **Verified Badge System**: Cryptographically signed authenticity for heritage providers.
- **NFT Minting**: Admin controls for registering local heritage nodes on the decentralized ledger.

## 🛠️ Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Intelligence**: Google Gemini AI
- **Mapping**: Google Maps JavaScript API (Visualization & Transit Layers)
- **Immersive**: A-Frame (WebXR)
- **Database**: Prisma ORM with SQLite
- **Styling**: Tailwind CSS & Shadcn UI
- **Certification**: Blockchain-simulated registry

## 🚀 Quick Start

1. **Clone the repository:**
   ```bash
   git clone git@github.com:Dhananjay-Sai-Kumar-K/Jharkand_AI_Tourist_Platform_SIH_25.git
   cd Jharkand_AI_Tourist_Platform_SIH_25
   ```

2. **Setup Credentials:**
   Copy `.env.example` to `.env` and fill in your keys.
   ```bash
   cp .env.example .env
   ```

3. **Install Dependencies:**
   ```bash
   npm install
   ```

4. **Initialize Metadata Ledger:**
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Engage Neural Grid:**
   ```bash
   npm run dev
   ```

## 📜 Soul of the Land

This platform is more than code—it is a digital bridge to the "Land of Forests". By combining cutting-edge AI with the immutable trust of Blockchain, we ensure that Jharkhand's tribal heritage is preserved, verified, and shared with the global community in its most authentic form.

---
*Built with ❤️ for Jharkhand Tourism | SIH 2025*
