// Comprehensive Lighter Protocol Market Data
// Complete list of all 22 active perpetual futures markets
// Data extracted from https://app.lighter.xyz live trading interface

export const COMPREHENSIVE_LIGHTER_MARKETS = [
  // Major Markets (50x leverage)
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    maxLeverage: 50,
    imr: 2.0,
    mmr: 1.2,
    cmr: 0.8,
    category: 'majors',
    currentPrice: 109405.7,
    volume24h: 3809306073.43,
    openInterest: 427891886.71,
    fundingRate: 0.0100
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    maxLeverage: 50,
    imr: 2.0,
    mmr: 1.2,
    cmr: 0.8,
    category: 'majors',
    currentPrice: 3994.20,
    volume24h: 999530995.26,
    openInterest: 289765731.82,
    fundingRate: 0.0100
  },

  // High Leverage Markets (20-25x)
  {
    symbol: 'SOL',
    name: 'Solana',
    maxLeverage: 25,
    imr: 4.0,
    mmr: 2.4,
    cmr: 1.6,
    category: 'layer1',
    currentPrice: 201.350,
    volume24h: 193061121.78,
    openInterest: 66553923.82,
    fundingRate: 0.0028
  },
  {
    symbol: 'HYPE',
    name: 'Hyperliquid',
    maxLeverage: 20,
    imr: 5.0,
    mmr: 3.0,
    cmr: 2.0,
    category: 'new',
    currentPrice: 44.0930,
    volume24h: 183862697.10,
    openInterest: 114996016.70,
    fundingRate: 0.0198
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    maxLeverage: 20,
    imr: 5.0,
    mmr: 3.0,
    cmr: 2.0,
    category: 'majors',
    currentPrice: 964.6299,
    volume24h: 105813655.84,
    openInterest: 25057759.66,
    fundingRate: 0.0100
  },
  {
    symbol: 'XRP',
    name: 'XRP',
    maxLeverage: 20,
    imr: 5.0,
    mmr: 3.0,
    cmr: 2.0,
    category: 'majors',
    currentPrice: 2.785484,
    volume24h: 11680330.51,
    openInterest: 5700129.42,
    fundingRate: 0.0100
  },

  // Medium Leverage Markets (10-15x)
  {
    symbol: 'ARB',
    name: 'Arbitrum',
    maxLeverage: 15,
    imr: 6.67,
    mmr: 4.0,
    cmr: 2.67,
    category: 'layer2',
    currentPrice: 0.41305,
    volume24h: 4939749.60,
    openInterest: 5786217.97,
    fundingRate: 0.0060
  },
  {
    symbol: 'XPL',
    name: 'XPL Token',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 1.49878,
    volume24h: 161420547.49,
    openInterest: 110624931.99,
    fundingRate: 0.0900
  },
  {
    symbol: 'ENA',
    name: 'Ethena',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 0.56586,
    volume24h: 4475664.14,
    openInterest: 23009015.60,
    fundingRate: 0.0100
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 20.60259,
    volume24h: 3481714.56,
    openInterest: 5714814.75,
    fundingRate: 0.0100
  },
  {
    symbol: 'TRUMP',
    name: 'Trump Token',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'new',
    currentPrice: 7.4299,
    volume24h: 2191819.79,
    openInterest: 5597194.51,
    fundingRate: -0.0396
  },
  {
    symbol: 'FARTCOIN',
    name: 'Fartcoin',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'new',
    currentPrice: 0.57645,
    volume24h: 3360624.49,
    openInterest: 4668829.35,
    fundingRate: 0.0100
  },
  {
    symbol: 'SUI',
    name: 'Sui',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'layer1',
    currentPrice: 3.12209,
    volume24h: 5521663.24,
    openInterest: 4496693.88,
    fundingRate: 0.0068
  },
  {
    symbol: 'IP',
    name: 'IP Token',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 8.7610,
    volume24h: 3473342.91,
    openInterest: 4445773.88,
    fundingRate: 0.0100
  },

  // Lower Leverage Markets (5-8x)
  {
    symbol: 'PUMP',
    name: 'Pump Token',
    maxLeverage: 8,
    imr: 12.5,
    mmr: 7.5,
    cmr: 5.0,
    category: 'new',
    currentPrice: 0.005110,
    volume24h: 10905025.15,
    openInterest: 15019146.20,
    fundingRate: 0.0100
  },
  {
    symbol: 'PAXG',
    name: 'PAX Gold',
    maxLeverage: 8,
    imr: 12.5,
    mmr: 7.5,
    cmr: 5.0,
    category: 'majors',
    currentPrice: 3777.42,
    volume24h: 12514234.13,
    openInterest: 5883602.15,
    fundingRate: 0.0012
  },
  {
    symbol: 'ASTER',
    name: 'Aster',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 1.78577,
    volume24h: 63718705.96,
    openInterest: 45079920.73,
    fundingRate: 0.0732
  },
  {
    symbol: 'MNT',
    name: 'Mantle',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'layer2',
    currentPrice: 1.68773,
    volume24h: 4080643.91,
    openInterest: 8758195.57,
    fundingRate: 0.0100
  },
  {
    symbol: 'KAITO',
    name: 'Kaito',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 1.34364,
    volume24h: 22383822.52,
    openInterest: 6146065.76,
    fundingRate: -1.0772
  },
  {
    symbol: 'WLFI',
    name: 'World Liberty Financial',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 0.20887,
    volume24h: 3374084.33,
    openInterest: 5926040.33,
    fundingRate: 0.0100
  },

  // Lowest Leverage Markets (3x)
  {
    symbol: 'WLD',
    name: 'Worldcoin',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'new',
    currentPrice: 1.99892,
    volume24h: 4080647.45,
    openInterest: 8769134.83,
    fundingRate: 0.0100
  },
  {
    symbol: 'LINEA',
    name: 'Linea',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'layer2',
    currentPrice: 0.027535,
    volume24h: 2851675.14,
    openInterest: 7022782.70,
    fundingRate: 0.0100
  }
];

export const COMPREHENSIVE_MARKET_CATEGORIES = [
  { id: 'all', name: 'All Coins', count: 22 },
  { id: 'majors', name: 'Majors', count: 5 },
  { id: 'new', name: 'NEW ⚡', count: 5 },
  { id: 'defi', name: 'DeFi', count: 7 },
  { id: 'layer1', name: 'Layer 1', count: 2 },
  { id: 'layer2', name: 'Layer 2', count: 3 }
];

// Leverage groups for easy filtering
export const LEVERAGE_GROUPS = {
  high: COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 20),
  medium: COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 10 && m.maxLeverage < 20),
  low: COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage < 10)
};

// Function to get market by symbol
export const getComprehensiveMarketBySymbol = (symbol) => {
  return COMPREHENSIVE_LIGHTER_MARKETS.find(market => market.symbol === symbol);
};

// Function to get markets by category
export const getComprehensiveMarketsByCategory = (category) => {
  if (category === 'all') return COMPREHENSIVE_LIGHTER_MARKETS;
  return COMPREHENSIVE_LIGHTER_MARKETS.filter(market => market.category === category);
};

// Function to search markets
export const searchComprehensiveMarkets = (query) => {
  const searchTerm = query.toLowerCase();
  return COMPREHENSIVE_LIGHTER_MARKETS.filter(market => 
    market.symbol.toLowerCase().includes(searchTerm) ||
    market.name.toLowerCase().includes(searchTerm)
  );
};

// Function to get markets by leverage range
export const getMarketsByLeverageRange = (minLeverage, maxLeverage) => {
  return COMPREHENSIVE_LIGHTER_MARKETS.filter(market => 
    market.maxLeverage >= minLeverage && market.maxLeverage <= maxLeverage
  );
};

// Default market for examples (ETH)
export const COMPREHENSIVE_DEFAULT_MARKET = COMPREHENSIVE_LIGHTER_MARKETS[1];

// Market statistics
export const MARKET_STATS = {
  totalMarkets: COMPREHENSIVE_LIGHTER_MARKETS.length,
  totalVolume24h: COMPREHENSIVE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.volume24h, 0),
  totalOpenInterest: COMPREHENSIVE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.openInterest, 0),
  averageLeverage: COMPREHENSIVE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.maxLeverage, 0) / COMPREHENSIVE_LIGHTER_MARKETS.length,
  leverageDistribution: {
    '50x': COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage === 50).length,
    '20-25x': COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 20 && m.maxLeverage <= 25).length,
    '10-15x': COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 10 && m.maxLeverage < 20).length,
    '5-8x': COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 5 && m.maxLeverage < 10).length,
    '3x': COMPREHENSIVE_LIGHTER_MARKETS.filter(m => m.maxLeverage === 3).length
  }
};
