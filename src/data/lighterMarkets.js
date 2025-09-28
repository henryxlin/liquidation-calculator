// Lighter Protocol Market Specifications (Testnet)
// Source: https://docs.lighter.xyz/perpetual-futures/contract-specifications

export const LIGHTER_MARKETS = {
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum',
    priceStep: 0.01,
    amountStep: 0.0001,
    maxLeverage: 50,
    IMR: 0.02,      // 2% Initial Margin Requirement
    MMR: 0.012,     // 1.2% Maintenance Margin Requirement  
    CMR: 0.008,     // 0.8% Close-out Margin Requirement
    fundingPeriod: 1 // 1 hour
  },
  BTC: {
    symbol: 'BTC',
    name: 'Bitcoin',
    priceStep: 0.1,
    amountStep: 0.00001,
    maxLeverage: 50,
    IMR: 0.02,      // 2%
    MMR: 0.012,     // 1.2%
    CMR: 0.008,     // 0.8%
    fundingPeriod: 1
  },
  SOL: {
    symbol: 'SOL',
    name: 'Solana',
    priceStep: 0.001,
    amountStep: 0.001,
    maxLeverage: 15,
    IMR: 0.0666,    // 6.66%
    MMR: 0.0399,    // 3.99%
    CMR: 0.0266,    // 2.66%
    fundingPeriod: 1
  },
  DOGE: {
    symbol: 'DOGE',
    name: 'Dogecoin',
    priceStep: 0.0001,
    amountStep: 0.01,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  PEPE: {
    symbol: 'PEPE',
    name: 'Pepe',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  WIF: {
    symbol: 'WIF',
    name: 'Dogwifhat',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  WLD: {
    symbol: 'WLD',
    name: 'Worldcoin',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  XRP: {
    symbol: 'XRP',
    name: 'Ripple',
    priceStep: 0.000001,
    amountStep: 1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  LINK: {
    symbol: 'LINK',
    name: 'Chainlink',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  AVAX: {
    symbol: 'AVAX',
    name: 'Avalanche',
    priceStep: 0.0001,
    amountStep: 0.01,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  NEAR: {
    symbol: 'NEAR',
    name: 'Near Protocol',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  DOT: {
    symbol: 'DOT',
    name: 'Polkadot',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  },
  TON: {
    symbol: 'TON',
    name: 'Toncoin',
    priceStep: 0.00001,
    amountStep: 0.1,
    maxLeverage: 5,
    IMR: 0.20,      // 20%
    MMR: 0.12,      // 12%
    CMR: 0.08,      // 8%
    fundingPeriod: 1
  },
  TAO: {
    symbol: 'TAO',
    name: 'Bittensor',
    priceStep: 0.01,
    amountStep: 0.001,
    maxLeverage: 3,
    IMR: 0.3333,    // 33.33%
    MMR: 0.20,      // 20%
    CMR: 0.1333,    // 13.33%
    fundingPeriod: 1
  },
  POL: {
    symbol: 'POL',
    name: 'Polygon',
    priceStep: 0.000001,
    amountStep: 1,
    maxLeverage: 8,
    IMR: 0.125,     // 12.5%
    MMR: 0.075,     // 7.5%
    CMR: 0.05,      // 5%
    fundingPeriod: 1
  }
};

// Helper function to get market data
export const getMarketData = (symbol) => {
  return LIGHTER_MARKETS[symbol] || null;
};

// Get all available markets
export const getAllMarkets = () => {
  return Object.values(LIGHTER_MARKETS);
};

// Get market symbols
export const getMarketSymbols = () => {
  return Object.keys(LIGHTER_MARKETS);
};

// Validate if market exists
export const isValidMarket = (symbol) => {
  return symbol in LIGHTER_MARKETS;
};

// Get margin requirements for a market
export const getMarginRequirements = (symbol) => {
  const market = LIGHTER_MARKETS[symbol];
  if (!market) return null;
  
  return {
    IMR: market.IMR,
    MMR: market.MMR,
    CMR: market.CMR,
    maxLeverage: market.maxLeverage
  };
};
