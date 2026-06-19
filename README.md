# Authentix

Authentix is a standalone, secure trainee credentials verification registry portal designed to authenticate and verify certificates and certificate letters issued by Sri Lanka Telecom PLC.

## Features
- **Public Search**: Verify certificates using the Certificate Number or Letter Reference Number.
- **QR Code Scan Integration**: QR codes printed on official documents automatically link to verification routes (`/verify-certificate/:id` and `/verify-letter/:id`).
- **Premium Aesthetics**: Clean glassmorphism styling, responsive neumorphic details, and a dark/light mode toggle with smooth, hardware-accelerated transitions.
- **Security**: Utilizes public token-less verification endpoints protected by backend rate-limiting middleware.

## Getting Started

### Installation
1. Install project dependencies:
   ```bash
   npm install
   ```

### Development
1. Start the Vite local development server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:5174](http://localhost:5174) in your browser.

### Build
1. Build the production bundle:
   ```bash
   npm run build
   ```
