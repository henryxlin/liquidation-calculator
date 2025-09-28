// Generic Liquidation Calculations
// Advanced liquidation mechanics with zero price mechanism

export const LIQUIDATION_FEE_PERCENT = 0.01; // 1% liquidation fee

// Validation function for inputs
export const validateInputs = (inputs) => {
  const errors = {};
  let isValid = true;

  // Asset information validation
  if (!inputs.assetSymbol || inputs.assetSymbol.trim() === '') {
    errors.assetSymbol = 'Asset symbol is required';
    isValid = false;
  }

  // Position validation
  if (!inputs.positionSize || inputs.positionSize === '' || parseFloat(inputs.positionSize) === 0) {
    errors.positionSize = 'Position size is required and cannot be zero';
    isValid = false;
  }

  // Price validation
  if (!inputs.entryPrice || parseFloat(inputs.entryPrice) <= 0) {
    errors.entryPrice = 'Entry price must be greater than zero';
    isValid = false;
  }

  if (!inputs.markPrice || parseFloat(inputs.markPrice) <= 0) {
    errors.markPrice = 'Mark price must be greater than zero';
    isValid = false;
  }

  // Collateral validation
  if (!inputs.totalCollateral || parseFloat(inputs.totalCollateral) <= 0) {
    errors.totalCollateral = 'Total collateral must be greater than zero';
    isValid = false;
  }

  // Margin requirements validation
  if (!inputs.imr || parseFloat(inputs.imr) <= 0) {
    errors.imr = 'Initial Margin Ratio must be greater than zero';
    isValid = false;
  }

  if (!inputs.mmr || parseFloat(inputs.mmr) <= 0) {
    errors.mmr = 'Maintenance Margin Ratio must be greater than zero';
    isValid = false;
  }

  if (!inputs.cmr || parseFloat(inputs.cmr) <= 0) {
    errors.cmr = 'Close-out Margin Ratio must be greater than zero';
    isValid = false;
  }

  if (!inputs.leverage || parseFloat(inputs.leverage) <= 0) {
    errors.leverage = 'Leverage must be greater than zero';
    isValid = false;
  }

  // Margin hierarchy validation (CMR < MMR < IMR)
  if (inputs.imr && inputs.mmr && inputs.cmr) {
    const imr = parseFloat(inputs.imr);
    const mmr = parseFloat(inputs.mmr);
    const cmr = parseFloat(inputs.cmr);

    if (cmr >= mmr) {
      errors.cmr = 'CMR must be less than MMR';
      isValid = false;
    }

    if (mmr >= imr) {
      errors.mmr = 'MMR must be less than IMR';
      isValid = false;
    }
  }

  // Isolated margin validation
  if (inputs.marginMode === 'isolated') {
    if (!inputs.allocatedMargin || parseFloat(inputs.allocatedMargin) <= 0) {
      errors.allocatedMargin = 'Allocated margin is required for isolated positions';
      isValid = false;
    }
  }

  return { isValid, errors };
};

// Main calculation function for liquidation metrics
export const calculateLiquidationMetrics = (params) => {
  const {
    assetSymbol,
    positionSize,
    entryPrice,
    markPrice,
    totalCollateral,
    marginMode,
    allocatedMargin,
    imr,
    mmr,
    cmr,
    leverage
  } = params;

  // Convert percentages to decimals
  const imrDecimal = parseFloat(imr) / 100;
  const mmrDecimal = parseFloat(mmr) / 100;
  const cmrDecimal = parseFloat(cmr) / 100;

  // Basic calculations
  const positionSizeNum = parseFloat(positionSize);
  const entryPriceNum = parseFloat(entryPrice);
  const markPriceNum = parseFloat(markPrice);
  const totalCollateralNum = parseFloat(totalCollateral);
  const leverageNum = parseFloat(leverage);

  const notionalValue = Math.abs(positionSizeNum * markPriceNum);
  const unrealizedPnL = positionSizeNum * (markPriceNum - entryPriceNum);
  const accountValue = totalCollateralNum + unrealizedPnL;
  
  // Available margin for calculations
  const availableMargin = marginMode === 'isolated' ? parseFloat(allocatedMargin) : accountValue;
  
  // Position direction
  const isLong = positionSizeNum > 0;
  const positionDirection = isLong ? 'up' : 'down';
  const positionType = isLong ? 'Long' : 'Short';

  // Margin requirements based on notional value
  const initialMarginRequired = notionalValue * imrDecimal;
  const maintenanceMarginRequired = notionalValue * mmrDecimal;
  const closeoutMarginRequired = notionalValue * cmrDecimal;

  // Liquidation fee (1% of notional value)
  const liquidationFee = notionalValue * LIQUIDATION_FEE_PERCENT;

  // Health ratios (how much margin we have vs what's required)
  const initialMarginRatio = availableMargin / initialMarginRequired;
  const maintenanceMarginRatio = availableMargin / maintenanceMarginRequired;
  const closeoutMarginRatio = availableMargin / closeoutMarginRequired;

  // Determine liquidation state based on margin coverage
  let liquidationState;
  let stateDescription;

  if (availableMargin < closeoutMarginRequired) {
    liquidationState = 'FULL_LIQUIDATION';
    stateDescription = 'Account below close-out margin. Full liquidation imminent.';
  } else if (availableMargin < maintenanceMarginRequired) {
    liquidationState = 'PARTIAL_LIQUIDATION';
    stateDescription = 'Account below maintenance margin. Partial liquidation triggered.';
  } else if (availableMargin < initialMarginRequired * 1.1) {
    liquidationState = 'PRE_LIQUIDATION';
    stateDescription = 'Account approaching maintenance margin. Limited operations allowed.';
  } else {
    liquidationState = 'HEALTHY';
    stateDescription = 'Account is healthy. Can execute any exchange operation.';
  }

  // Zero price calculation (maintains constant account health ratio)
  let zeroPrice;
  if (isLong) {
    // For long positions: zeroPrice = markPrice × (1 - (MMR × accountValue) / maintenanceMarginReq)
    zeroPrice = markPriceNum * (1 - (mmrDecimal * accountValue) / maintenanceMarginRequired);
  } else {
    // For short positions: zeroPrice = markPrice × (1 + (MMR × accountValue) / maintenanceMarginReq)
    zeroPrice = markPriceNum * (1 + (mmrDecimal * accountValue) / maintenanceMarginRequired);
  }

  // Estimated liquidation price (simplified calculation)
  let liquidationPrice;
  if (isLong) {
    liquidationPrice = entryPriceNum - (availableMargin - closeoutMarginRequired - liquidationFee) / Math.abs(positionSizeNum);
  } else {
    liquidationPrice = entryPriceNum + (availableMargin - closeoutMarginRequired - liquidationFee) / Math.abs(positionSizeNum);
  }

  // Leverage calculations
  const currentLeverage = notionalValue / availableMargin;
  const targetLeverage = leverageNum;

  return {
    // Asset information
    assetSymbol,
    
    // Position details
    positionSize: positionSizeNum,
    positionDirection,
    positionType,
    notionalValue,
    unrealizedPnL,
    accountValue,
    
    // Liquidation state
    liquidationState,
    stateDescription,
    
    // Margin requirements
    initialMarginRequired,
    maintenanceMarginRequired,
    closeoutMarginRequired,
    liquidationFee,
    
    // Health ratios
    initialMarginRatio,
    maintenanceMarginRatio,
    closeoutMarginRatio,
    
    // Liquidation calculations
    zeroPrice: Math.max(0, zeroPrice),
    liquidationPrice: Math.max(0, liquidationPrice),
    
    // Leverage
    currentLeverage,
    targetLeverage,
    
    // Margin mode
    marginMode,
    availableMargin
  };
};

// Utility functions for formatting
export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

export const formatNumber = (value, decimals = 2) => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  }).format(value);
};

export const formatPercentage = (value) => {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);
};

export const formatLeverage = (value) => {
  return `${formatNumber(value, 1)}x`;
};

// Get badge class for liquidation state
export const getLiquidationStateBadgeClass = (state) => {
  switch (state) {
    case 'HEALTHY':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'PRE_LIQUIDATION':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'PARTIAL_LIQUIDATION':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'FULL_LIQUIDATION':
      return 'bg-red-100 text-red-800 border-red-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};
