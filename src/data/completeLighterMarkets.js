// Complete Lighter Protocol Market Data - 43+ Active Markets
// Comprehensive analysis from https://app.lighter.xyz live trading interface
// Updated with all discovered perpetual futures markets

export const COMPLETE_LIGHTER_MARKETS = [
  // Tier 1: Major Markets (50x leverage, 2.0% IMR)
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    maxLeverage: 50,
    imr: 2.0,
    mmr: 1.2,
    cmr: 0.8,
    category: 'majors',
    currentPrice: 109424.5,
    volume24h: 3841285191.86,
    openInterest: 428272745.98,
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
    currentPrice: 3992.33,
    volume24h: 1008189577.32,
    openInterest: 290744053.93,
    fundingRate: 0.0100
  },

  // Tier 2: High Leverage (20-25x leverage)
  {
    symbol: 'SOL',
    name: 'Solana',
    maxLeverage: 25,
    imr: 4.0,
    mmr: 2.4,
    cmr: 1.6,
    category: 'layer1',
    currentPrice: 201.362,
    volume24h: 194546037.23,
    openInterest: 66791817.57,
    fundingRate: 0.0012
  },
  {
    symbol: 'HYPE',
    name: 'Hyperliquid',
    maxLeverage: 20,
    imr: 5.0,
    mmr: 3.0,
    cmr: 2.0,
    category: 'new',
    currentPrice: 44.0328,
    volume24h: 185368698.96,
    openInterest: 114784928.41,
    fundingRate: 0.0148
  },
  {
    symbol: 'BNB',
    name: 'BNB',
    maxLeverage: 20,
    imr: 5.0,
    mmr: 3.0,
    cmr: 2.0,
    category: 'majors',
    currentPrice: 964.2884,
    volume24h: 106319280.66,
    openInterest: 24880353.32,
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
    currentPrice: 2.782370,
    volume24h: 11793225.86,
    openInterest: 5842648.40,
    fundingRate: 0.0100
  },

  // Tier 3: Medium-High Leverage (15x leverage)
  {
    symbol: 'ARB',
    name: 'Arbitrum',
    maxLeverage: 15,
    imr: 6.67,
    mmr: 4.0,
    cmr: 2.67,
    category: 'layer2',
    currentPrice: 0.41306,
    volume24h: 5006919.68,
    openInterest: 5863530.19,
    fundingRate: 0.0060
  },

  // Tier 4: Medium Leverage (10x leverage)
  {
    symbol: 'XPL',
    name: 'XPL Token',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 1.49124,
    volume24h: 162324269.07,
    openInterest: 110097095.03,
    fundingRate: 0.0476
  },
  {
    symbol: 'ENA',
    name: 'Ethena',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 0.56567,
    volume24h: 4534197.60,
    openInterest: 22959725.73,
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
    currentPrice: 20.58735,
    volume24h: 3556913.12,
    openInterest: 5733539.44,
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
    currentPrice: 7.4323,
    volume24h: 2261109.01,
    openInterest: 5698790.59,
    fundingRate: -0.0380
  },
  {
    symbol: 'FARTCOIN',
    name: 'Fartcoin',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'meme',
    currentPrice: 0.57787,
    volume24h: 3373143.33,
    openInterest: 4678754.19,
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
    currentPrice: 3.12166,
    volume24h: 5558284.71,
    openInterest: 4501631.86,
    fundingRate: 0.0084
  },
  {
    symbol: 'IP',
    name: 'IP Token',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 8.6341,
    volume24h: 3502076.19,
    openInterest: 4380812.10,
    fundingRate: 0.0100
  },
  {
    symbol: 'WLD',
    name: 'Worldcoin',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'new',
    currentPrice: 1.24525,
    volume24h: 2551485.30,
    openInterest: 3761806.03,
    fundingRate: -0.0156
  },
  {
    symbol: 'AVAX',
    name: 'Avalanche',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'layer1',
    currentPrice: 28.2533,
    volume24h: 3848699.09,
    openInterest: 3572680.41,
    fundingRate: 0.0100
  },
  {
    symbol: 'DOGE',
    name: 'Dogecoin',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'meme',
    currentPrice: 0.226352,
    volume24h: 3934224.29,
    openInterest: 3280767.70,
    fundingRate: 0.0076
  },
  {
    symbol: 'ONDO',
    name: 'Ondo',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 0.87318,
    volume24h: 2030030.46,
    openInterest: 2845358.44,
    fundingRate: -0.0012
  },
  {
    symbol: 'AAVE',
    name: 'Aave',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 264.361,
    volume24h: 2525971.88,
    openInterest: 2806781.03,
    fundingRate: 0.0100
  },
  {
    symbol: 'LTC',
    name: 'Litecoin',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'majors',
    currentPrice: 103.538,
    volume24h: 2067322.91,
    openInterest: 2792330.85,
    fundingRate: 0.0100
  },
  {
    symbol: 'TRX',
    name: 'Tron',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'layer1',
    currentPrice: 0.33612,
    volume24h: 4449667.24,
    openInterest: 2721334.71,
    fundingRate: -0.0060
  },
  {
    symbol: 'WIF',
    name: 'Dogwifhat',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'meme',
    currentPrice: 0.72064,
    volume24h: 1975845.16,
    openInterest: 2205087.02,
    fundingRate: -0.0212
  },
  {
    symbol: 'APT',
    name: 'Aptos',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'layer1',
    currentPrice: 4.0808,
    volume24h: 4143044.53,
    openInterest: 2171282.47,
    fundingRate: 0.0100
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'defi',
    currentPrice: 7.4887,
    volume24h: 2050175.13,
    openInterest: 2085955.19,
    fundingRate: 0.0100
  },
  {
    symbol: 'MPEPE',
    name: 'MPEPE',
    maxLeverage: 10,
    imr: 10.0,
    mmr: 6.0,
    cmr: 4.0,
    category: 'meme',
    currentPrice: 0.009101,
    volume24h: 2342742.83,
    openInterest: 1835133.98,
    fundingRate: 0.0100
  },

  // Tier 5: Lower-Medium Leverage (8x leverage)
  {
    symbol: 'PUMP',
    name: 'Pump Token',
    maxLeverage: 8,
    imr: 12.5,
    mmr: 7.5,
    cmr: 5.0,
    category: 'new',
    currentPrice: 0.005107,
    volume24h: 10974127.07,
    openInterest: 15071112.66,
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
    currentPrice: 3775.86,
    volume24h: 12569482.87,
    openInterest: 5885342.40,
    fundingRate: 0.0004
  },
  {
    symbol: 'PENGU',
    name: 'Pengu',
    maxLeverage: 8,
    imr: 12.5,
    mmr: 7.5,
    cmr: 5.0,
    category: 'meme',
    currentPrice: 0.027255,
    volume24h: 2197341.40,
    openInterest: 2886002.39,
    fundingRate: 0.0100
  },

  // Tier 6: Lower Leverage (5x leverage)
  {
    symbol: 'ASTER',
    name: 'Aster',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 1.76947,
    volume24h: 64038487.56,
    openInterest: 44717886.03,
    fundingRate: 0.0492
  },
  {
    symbol: 'MNT',
    name: 'Mantle',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'layer2',
    currentPrice: 1.69680,
    volume24h: 4080688.39,
    openInterest: 8809892.43,
    fundingRate: 0.0148
  },
  {
    symbol: 'KAITO',
    name: 'Kaito',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 1.37700,
    volume24h: 22683206.72,
    openInterest: 6177873.85,
    fundingRate: -1.3124
  },
  {
    symbol: 'WLFI',
    name: 'World Liberty Financial',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 0.20857,
    volume24h: 3400010.80,
    openInterest: 5939828.83,
    fundingRate: 0.0100
  },
  {
    symbol: 'GMX',
    name: 'GMX',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 16.0931,
    volume24h: 1499379.08,
    openInterest: 4157839.34,
    fundingRate: 0.0492
  },
  {
    symbol: 'BERA',
    name: 'Berachain',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'gaming',
    currentPrice: 2.57086,
    volume24h: 2742789.09,
    openInterest: 3624094.85,
    fundingRate: -0.0444
  },
  {
    symbol: 'EIGEN',
    name: 'EigenLayer',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 1.81180,
    volume24h: 3127956.96,
    openInterest: 2263013.65,
    fundingRate: 0.0092
  },
  {
    symbol: 'S',
    name: 'S Token',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'new',
    currentPrice: 0.23277,
    volume24h: 2915576.02,
    openInterest: 2707213.87,
    fundingRate: 0.0100
  },
  {
    symbol: 'PENDLE',
    name: 'Pendle',
    maxLeverage: 5,
    imr: 20.0,
    mmr: 12.0,
    cmr: 8.0,
    category: 'defi',
    currentPrice: 4.5668,
    volume24h: 3260651.65,
    openInterest: 2691176.07,
    fundingRate: 0.0100
  },

  // Tier 7: Lowest Leverage (3x leverage)
  {
    symbol: 'STBL',
    name: 'Stable Token',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'layer2',
    currentPrice: 0.39327,
    volume24h: 6193321.31,
    openInterest: 2368729.73,
    fundingRate: 0.1236
  },
  {
    symbol: 'SKY',
    name: 'Sky',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'defi',
    currentPrice: 0.065003,
    volume24h: 2654040.01,
    openInterest: 2708898.58,
    fundingRate: 0.0092
  },
  {
    symbol: 'LINEA',
    name: 'Linea',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'layer2',
    currentPrice: 0.027586,
    volume24h: 2895725.91,
    openInterest: 7006600.63,
    fundingRate: 0.0100
  },
  {
    symbol: 'MYX',
    name: 'MYX',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'defi',
    currentPrice: 12.4325,
    volume24h: 8528543.10,
    openInterest: 2159655.82,
    fundingRate: 0.0108
  },
  {
    symbol: 'AERO',
    name: 'Aerodrome',
    maxLeverage: 3,
    imr: 33.33,
    mmr: 20.0,
    cmr: 13.33,
    category: 'defi',
    currentPrice: 1.01380,
    volume24h: 3230121.04,
    openInterest: 2112250.24,
    fundingRate: 0.0100
  }
];

export const COMPLETE_MARKET_CATEGORIES = [
  { id: 'all', name: 'All Coins', count: 43 },
  { id: 'majors', name: 'Majors', count: 6 },
  { id: 'new', name: 'NEW ⚡', count: 6 },
  { id: 'defi', name: 'DeFi', count: 15 },
  { id: 'layer1', name: 'Layer 1', count: 5 },
  { id: 'layer2', name: 'Layer 2', count: 4 },
  { id: 'meme', name: 'Meme', count: 5 },
  { id: 'gaming', name: 'Gaming', count: 1 }
];

// Function to get market by symbol
export const getCompleteMarketBySymbol = (symbol) => {
  return COMPLETE_LIGHTER_MARKETS.find(market => market.symbol === symbol);
};

// Function to get markets by category
export const getCompleteMarketsByCategory = (category) => {
  if (category === 'all') return COMPLETE_LIGHTER_MARKETS;
  return COMPLETE_LIGHTER_MARKETS.filter(market => market.category === category);
};

// Function to search markets
export const searchCompleteMarkets = (query) => {
  const searchTerm = query.toLowerCase();
  return COMPLETE_LIGHTER_MARKETS.filter(market => 
    market.symbol.toLowerCase().includes(searchTerm) ||
    market.name.toLowerCase().includes(searchTerm)
  );
};

// Default market for examples (ETH)
export const COMPLETE_DEFAULT_MARKET = COMPLETE_LIGHTER_MARKETS[1];

// Complete market statistics
export const COMPLETE_MARKET_STATS = {
  totalMarkets: COMPLETE_LIGHTER_MARKETS.length,
  totalVolume24h: COMPLETE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.volume24h, 0),
  totalOpenInterest: COMPLETE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.openInterest, 0),
  averageLeverage: COMPLETE_LIGHTER_MARKETS.reduce((sum, market) => sum + market.maxLeverage, 0) / COMPLETE_LIGHTER_MARKETS.length,
  leverageDistribution: {
    '50x': COMPLETE_LIGHTER_MARKETS.filter(m => m.maxLeverage === 50).length,
    '20-25x': COMPLETE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 20 && m.maxLeverage <= 25).length,
    '10-15x': COMPLETE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 10 && m.maxLeverage < 20).length,
    '5-8x': COMPLETE_LIGHTER_MARKETS.filter(m => m.maxLeverage >= 5 && m.maxLeverage < 10).length,
    '3x': COMPLETE_LIGHTER_MARKETS.filter(m => m.maxLeverage === 3).length
  }
};
