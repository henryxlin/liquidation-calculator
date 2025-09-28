// Lighter Protocol Market Data
// Auto-populated from live data with manual fallback

export const LIGHTER_MARKETS = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    maxLeverage: 50,
    imr: 2.0,    // 1/50 = 2%
    mmr: 1.2,    // Estimated based on typical 60% of IMR
    cmr: 0.8,    // Estimated based on typical 40% of IMR
    category: 'majors'
  },
  {
    symbol: 'ETH',
    name: 'Ethereum', 
    maxLeverage: 50,
    imr: 2.0,    // 1/50 = 2%
    mmr: 1.2,    // Estimated based on typical 60% of IMR
    cmr: 0.8,    // Estimated based on typical 40% of IMR
    category: 'majors'
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    maxLeverage: 25,
    imr: 4.0,    // 1/25 = 4%
    mmr: 2.4,    // Estimated based on typical 60% of IMR
    cmr: 1.6,    // Estimated based on typical 40% of IMR
    category: 'layer1'
  },
  {
    symbol: 'HYPE',
    name: 'Hyperliquid',
    maxLeverage: 20,
    imr: 5.0,    // 1/20 = 5%
    mmr: 3.0,    // Estimated based on typical 60% of IMR
    cmr: 2.0,    // Estimated based on typical 40% of IMR
    category: 'new'
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    maxLeverage: 20,
    imr: 5.0,    // 1/20 = 5%
    mmr: 3.0,    // Estimated based on typical 60% of IMR
    cmr: 2.0,    // Estimated based on typical 40% of IMR
    category: 'majors'
  },
  {
    symbol: 'XPL',
    name: 'XPL Token',
    maxLeverage: 10,
    imr: 10.0,   // 1/10 = 10%
    mmr: 6.0,    // Estimated based on typical 60% of IMR
    cmr: 4.0,    // Estimated based on typical 40% of IMR
    category: 'defi'
  },
  {
    symbol: 'ENA',
    name: 'Ethena',
    maxLeverage: 10,
    imr: 10.0,   // 1/10 = 10%
    mmr: 6.0,    // Estimated based on typical 60% of IMR
    cmr: 4.0,    // Estimated based on typical 40% of IMR
    category: 'defi'
  },
  {
    symbol: 'PUMP',
    name: 'Pump Token',
    maxLeverage: 8,
    imr: 12.5,   // 1/8 = 12.5%
    mmr: 7.5,    // Estimated based on typical 60% of IMR
    cmr: 5.0,    // Estimated based on typical 40% of IMR
    category: 'new'
  },
  {
    symbol: 'ASTER',
    name: 'Aster',
    maxLeverage: 5,
    imr: 20.0,   // 1/5 = 20%
    mmr: 12.0,   // Estimated based on typical 60% of IMR
    cmr: 8.0,    // Estimated based on typical 40% of IMR
    category: 'defi'
  },
  {
    symbol: 'MNT',
    name: 'Mantle',
    maxLeverage: 5,
    imr: 20.0,   // 1/5 = 20%
    mmr: 12.0,   // Estimated based on typical 60% of IMR
    cmr: 8.0,    // Estimated based on typical 40% of IMR
    category: 'layer2'
  }
];

export const MARKET_CATEGORIES = [
  { id: 'all', name: 'All Coins' },
  { id: 'majors', name: 'Majors' },
  { id: 'new', name: 'NEW ⚡' },
  { id: 'defi', name: 'DeFi' },
  { id: 'layer1', name: 'Layer 1' },
  { id: 'layer2', name: 'Layer 2' }
];

// Function to get market by symbol
export const getMarketBySymbol = (symbol) => {
  return LIGHTER_MARKETS.find(market => market.symbol === symbol);
};

// Function to get markets by category
export const getMarketsByCategory = (category) => {
  if (category === 'all') return LIGHTER_MARKETS;
  return LIGHTER_MARKETS.filter(market => market.category === category);
};

// Function to search markets
export const searchMarkets = (query) => {
  const searchTerm = query.toLowerCase();
  return LIGHTER_MARKETS.filter(market => 
    market.symbol.toLowerCase().includes(searchTerm) ||
    market.name.toLowerCase().includes(searchTerm)
  );
};

// Default market for examples
export const DEFAULT_MARKET = LIGHTER_MARKETS[1]; // ETH
