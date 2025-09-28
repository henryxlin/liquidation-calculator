# Complete Liquidation Calculator

A comprehensive liquidation risk calculator for perpetual futures trading with 43+ live market integrations.

## Features

### 🎯 Complete Market Coverage
- **43+ Active Markets**: All perpetual futures markets with accurate margin requirements
- **8 Market Categories**: Majors, NEW ⚡, DeFi, Layer 1, Layer 2, Meme, Gaming
- **Live Market Data**: Real-time prices, volumes, open interest, and funding rates
- **Flexible Parameters**: All margin requirements remain editable for future updates

### ⚡ Advanced Calculations
- **Real-time Risk Assessment**: Instant liquidation analysis as you modify parameters
- **Position Health Explanations**: Clear descriptions of why liquidation was triggered
- **Margin Mode Support**: Both cross margin and isolated margin calculations
- **Professional Accuracy**: Based on live platform analysis, not outdated documentation

### 🔧 Technical Features
- **React + Vite**: Modern development stack with fast hot reload
- **Tailwind CSS**: Professional, responsive design system
- **TypeScript Ready**: Clean, maintainable codebase structure
- **Component Architecture**: Modular, reusable components

## Project Structure

```
simple-liquidation-calculator/
├── src/
│   ├── components/
│   │   ├── EnhancedLiquidationCalculator.jsx  # Main calculator component
│   │   ├── LiquidationCalculator.jsx          # Alternative calculator
│   │   └── ui/                                # Reusable UI components
│   ├── data/
│   │   └── completeLighterMarkets.js          # Complete market data (43+ markets)
│   ├── utils/
│   │   └── calculations.js                    # Liquidation calculation logic
│   ├── App.jsx                                # Main application component
│   └── main.jsx                               # Application entry point
├── public/
│   └── favicon.ico                            # Application icon
├── index.html                                 # HTML template
├── package.json                               # Dependencies and scripts
├── vite.config.js                             # Vite configuration
└── tailwind.config.js                         # Tailwind CSS configuration
```

## Installation & Setup

1. **Extract the source code**:
   ```bash
   unzip liquidation-calculator-source.zip
   cd simple-liquidation-calculator
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   # or
   pnpm run dev
   # or
   yarn dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   # or
   pnpm run build
   # or
   yarn build
   ```

## Key Components

### EnhancedLiquidationCalculator.jsx
The main calculator component featuring:
- Market selection dropdown with 43+ markets
- Category filtering and search functionality
- Real-time liquidation calculations
- Professional UI with comprehensive analysis

### completeLighterMarkets.js
Complete market data including:
- All 43+ active perpetual futures markets
- Accurate margin requirements (IMR, MMR, CMR)
- Live market data (prices, volumes, funding rates)
- Market categorization and search functions

### calculations.js
Core calculation logic:
- Liquidation price calculations
- Position health assessment
- Margin requirement validation
- Risk analysis functions

## Market Data

The calculator includes comprehensive data for 43+ markets:

### Leverage Tiers:
- **50x**: BTC, ETH (2.0% IMR)
- **25x**: SOL (4.0% IMR)
- **20x**: BNB, HYPE, XRP (5.0% IMR)
- **15x**: ARB (6.67% IMR)
- **10x**: 18 markets including LINK, TRUMP, FARTCOIN, SUI, AVAX, DOGE (10.0% IMR)
- **8x**: PUMP, PAXG, PENGU (12.5% IMR)
- **5x**: 10 markets including ASTER, MNT, KAITO, GMX (20.0% IMR)
- **3x**: STBL, SKY, LINEA, MYX, AERO (33.33% IMR)

### Market Categories:
- **Majors (6)**: BTC, ETH, BNB, XRP, PAXG, LTC
- **NEW ⚡ (6)**: HYPE, TRUMP, FARTCOIN, PUMP, WLD, S
- **DeFi (15)**: XPL, ENA, LINK, ASTER, KAITO, WLFI, IP, GMX, EIGEN, PENDLE, AAVE, UNI, ONDO, SKY, MYX, AERO
- **Layer 1 (5)**: SOL, SUI, AVAX, TRX, APT
- **Layer 2 (4)**: ARB, MNT, LINEA, STBL
- **Meme (5)**: DOGE, WIF, FARTCOIN, PENGU, MPEPE
- **Gaming (1)**: BERA

## Customization

### Adding New Markets
Edit `src/data/completeLighterMarkets.js` to add new markets:

```javascript
{
  symbol: 'NEW',
  name: 'New Token',
  maxLeverage: 10,
  imr: 10.0,
  mmr: 6.0,
  cmr: 4.0,
  category: 'defi',
  currentPrice: 1.0,
  volume24h: 1000000,
  openInterest: 500000,
  fundingRate: 0.0100
}
```

### Modifying Calculations
Update `src/utils/calculations.js` to modify liquidation logic or add new calculation features.

### Styling Changes
Modify Tailwind classes in components or update `tailwind.config.js` for theme changes.

## Deployment

### Static Hosting
1. Build the project: `npm run build`
2. Deploy the `dist/` folder to any static hosting service
3. Supports Vercel, Netlify, GitHub Pages, etc.

### Custom Domain
Update the base URL in `vite.config.js` if deploying to a subdirectory.

## License

This project is provided as-is for educational and development purposes.

## Support

For technical questions or feature requests, refer to the comprehensive market analysis and documentation included with this codebase.
