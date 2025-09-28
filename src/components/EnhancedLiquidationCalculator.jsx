import React, { useState, useEffect } from 'react';
import { validateInputs, calculateLiquidationMetrics, formatCurrency, formatNumber, formatPercentage, formatLeverage, getLiquidationStateBadgeClass } from '../utils/calculations';
import { COMPLETE_LIGHTER_MARKETS, COMPLETE_MARKET_CATEGORIES, getCompleteMarketBySymbol, getCompleteMarketsByCategory, searchCompleteMarkets, COMPLETE_DEFAULT_MARKET, COMPLETE_MARKET_STATS } from '../data/completeLighterMarkets';

const EnhancedLiquidationCalculator = () => {
  const [formData, setFormData] = useState({
    assetSymbol: '',
    positionSize: '',
    entryPrice: '',
    markPrice: '',
    totalCollateral: '',
    marginMode: 'cross',
    allocatedMargin: '',
    imr: '',
    mmr: '',
    cmr: '',
    leverage: ''
  });

  const [results, setResults] = useState(null);
  const [validation, setValidation] = useState({ isValid: false, errors: {} });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMarketSelector, setShowMarketSelector] = useState(false);
  const [filteredMarkets, setFilteredMarkets] = useState(COMPLETE_LIGHTER_MARKETS);

  // Filter markets based on category and search
  useEffect(() => {
    let markets = getCompleteMarketsByCategory(selectedCategory);
    if (searchQuery) {
      markets = searchCompleteMarkets(searchQuery);
    }
    setFilteredMarkets(markets);
  }, [selectedCategory, searchQuery]);

  // Validate inputs and calculate results
  useEffect(() => {
    const validationResult = validateInputs(formData);
    setValidation(validationResult);

    if (validationResult.isValid) {
      const calculationResults = calculateLiquidationMetrics(formData);
      setResults(calculationResults);
    } else {
      setResults(null);
    }
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleMarginModeChange = (mode) => {
    setFormData(prev => ({
      ...prev,
      marginMode: mode,
      allocatedMargin: mode === 'cross' ? '' : prev.allocatedMargin
    }));
  };

  const handleMarketSelect = (market) => {
    setFormData(prev => ({
      ...prev,
      assetSymbol: market.symbol,
      imr: market.imr.toString(),
      mmr: market.mmr.toString(),
      cmr: market.cmr.toString(),
      leverage: market.maxLeverage.toString()
    }));
    setShowMarketSelector(false);
    setSearchQuery('');
  };

  const loadExample = () => {
    const market = COMPLETE_DEFAULT_MARKET;
    setFormData({
      assetSymbol: market.symbol,
      positionSize: '2.5',
      entryPrice: '3200',
      markPrice: '3350',
      totalCollateral: '2000',
      marginMode: 'cross',
      allocatedMargin: '',
      imr: market.imr.toString(),
      mmr: market.mmr.toString(),
      cmr: market.cmr.toString(),
      leverage: '10'
    });
  };

  const clearForm = () => {
    setFormData({
      assetSymbol: '',
      positionSize: '',
      entryPrice: '',
      markPrice: '',
      totalCollateral: '',
      marginMode: 'cross',
      allocatedMargin: '',
      imr: '',
      mmr: '',
      cmr: '',
      leverage: ''
    });
  };

  const getHealthExplanation = (results) => {
    if (!results) return '';

    const { liquidationState, availableMargin, initialMarginRequired, maintenanceMarginRequired, closeoutMarginRequired } = results;

    switch (liquidationState) {
      case 'HEALTHY':
        return `Position is healthy with sufficient margin. Available margin (${formatCurrency(availableMargin)}) exceeds initial margin requirement (${formatCurrency(initialMarginRequired)}) with comfortable buffer.`;
      
      case 'PRE_LIQUIDATION':
        return `Position is approaching liquidation risk. Available margin (${formatCurrency(availableMargin)}) is close to maintenance margin requirement (${formatCurrency(maintenanceMarginRequired)}). Consider adding collateral or reducing position size.`;
      
      case 'PARTIAL_LIQUIDATION':
        return `Position triggered partial liquidation because available margin (${formatCurrency(availableMargin)}) fell below maintenance margin requirement (${formatCurrency(maintenanceMarginRequired)}). The system will liquidate portions of the position to restore health.`;
      
      case 'FULL_LIQUIDATION':
        return `Position triggered full liquidation because available margin (${formatCurrency(availableMargin)}) fell below close-out margin requirement (${formatCurrency(closeoutMarginRequired)}). The entire position will be liquidated immediately to prevent further losses.`;
      
      default:
        return 'Unable to determine position health status.';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-xl mr-3">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Liquidation Calculator</h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate liquidation risks for perpetual futures with comprehensive market data from 43+ active markets
          </p>
          
          <div className="flex items-center justify-center space-x-6 mt-4 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
              Live Market Data
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              Real-time Calculations
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
              Editable Parameters
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-2 rounded-lg mr-3">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Position Details</h2>
            </div>
            <p className="text-gray-600 mb-6">Select from 43+ live markets or enter custom parameters for liquidation analysis</p>

            {/* Market Selection */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <h3 className="font-medium text-gray-900">Market Selection</h3>
              </div>
              
              <div className="relative">
                <button
                  onClick={() => setShowMarketSelector(!showMarketSelector)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-left flex items-center justify-between"
                >
                  <span className={formData.assetSymbol ? 'text-gray-900' : 'text-gray-500'}>
                    {formData.assetSymbol ? `${formData.assetSymbol} - Auto-populated` : 'Select a market to auto-populate'}
                  </span>
                  <svg className={`w-4 h-4 transition-transform ${showMarketSelector ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {showMarketSelector && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-80 overflow-hidden">
                    {/* Search */}
                    <div className="p-3 border-b">
                      <input
                        type="text"
                        placeholder="Search markets..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    {/* Categories */}
                    <div className="p-3 border-b">
                      <div className="flex flex-wrap gap-2">
                        {COMPLETE_MARKET_CATEGORIES.map(category => (
                          <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                              selectedCategory === category.id
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            {category.name} ({category.count})
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Market List */}
                    <div className="max-h-60 overflow-y-auto">
                      {filteredMarkets.map(market => (
                        <button
                          key={market.symbol}
                          onClick={() => handleMarketSelect(market)}
                          className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900">{market.symbol}</div>
                              <div className="text-sm text-gray-500">{market.name}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium text-blue-600">{market.maxLeverage}x</div>
                              <div className="text-xs text-gray-500">{market.imr}% IMR</div>
                            </div>
                          </div>
                        </button>
                      ))}
                      {filteredMarkets.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                          No markets found matching your search
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Asset Information */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <h3 className="font-medium text-gray-900">Asset Information</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Asset Symbol</label>
                  <input
                    type="text"
                    placeholder="e.g., ETH, BTC, SOL"
                    value={formData.assetSymbol}
                    onChange={(e) => handleInputChange('assetSymbol', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.assetSymbol ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.assetSymbol && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.assetSymbol}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Margin Requirements */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                <h3 className="font-medium text-gray-900">Margin Requirements (%)</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Initial Margin Ratio (IMR)</label>
                  <p className="text-xs text-gray-500 mb-1">Determines maximum leverage</p>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 2.0"
                    value={formData.imr}
                    onChange={(e) => handleInputChange('imr', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.imr ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.imr && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.imr}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Maintenance Margin Ratio (MMR)</label>
                  <p className="text-xs text-gray-500 mb-1">Triggers partial liquidation</p>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 1.2"
                    value={formData.mmr}
                    onChange={(e) => handleInputChange('mmr', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.mmr ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.mmr && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.mmr}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Close-out Margin Ratio (CMR)</label>
                  <p className="text-xs text-gray-500 mb-1">Triggers full liquidation</p>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 0.8"
                    value={formData.cmr}
                    onChange={(e) => handleInputChange('cmr', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.cmr ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.cmr && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.cmr}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Leverage</label>
                  <p className="text-xs text-gray-500 mb-1">Position leverage</p>
                  <input
                    type="number"
                    step="0.1"
                    placeholder="e.g., 10"
                    value={formData.leverage}
                    onChange={(e) => handleInputChange('leverage', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.leverage ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.leverage && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.leverage}</p>
                  )}
                </div>
              </div>

              <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Note:</strong> Values are auto-populated from market selection but can be edited. Margin requirements must follow: CMR &lt; MMR &lt; IMR.
                </p>
              </div>
            </div>

            {/* Position Details */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <h3 className="font-medium text-gray-900">Position Details</h3>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Position Size</label>
                  <p className="text-xs text-gray-500 mb-1">Positive for long, negative for short</p>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 1.5 or -2.0"
                    value={formData.positionSize}
                    onChange={(e) => handleInputChange('positionSize', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.positionSize ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.positionSize && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.positionSize}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Entry Price (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 3200"
                    value={formData.entryPrice}
                    onChange={(e) => handleInputChange('entryPrice', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.entryPrice ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.entryPrice && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.entryPrice}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Current Mark Price (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 3350"
                    value={formData.markPrice}
                    onChange={(e) => handleInputChange('markPrice', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.markPrice ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.markPrice && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.markPrice}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Collateral (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 2000"
                    value={formData.totalCollateral}
                    onChange={(e) => handleInputChange('totalCollateral', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.totalCollateral ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.totalCollateral && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.totalCollateral}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Margin Mode */}
            <div className="mb-6">
              <div className="flex items-center mb-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <h3 className="font-medium text-gray-900">Margin Mode</h3>
              </div>
              
              <div className="flex space-x-4 mb-4">
                <button
                  onClick={() => handleMarginModeChange('cross')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    formData.marginMode === 'cross'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Cross Margin
                </button>
                <button
                  onClick={() => handleMarginModeChange('isolated')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    formData.marginMode === 'isolated'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Isolated Margin
                </button>
              </div>

              {formData.marginMode === 'isolated' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Allocated Margin (USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g., 500"
                    value={formData.allocatedMargin}
                    onChange={(e) => handleInputChange('allocatedMargin', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      validation.errors.allocatedMargin ? 'border-red-300 bg-red-50' : 'border-gray-300'
                    }`}
                  />
                  {validation.errors.allocatedMargin && (
                    <p className="text-red-600 text-xs mt-1">{validation.errors.allocatedMargin}</p>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={loadExample}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Load Example
              </button>
              <button
                onClick={clearForm}
                className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                Clear Form
              </button>
            </div>
          </div>

          {/* Results Panel */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-2 rounded-lg mr-3">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H9a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Liquidation Analysis</h2>
            </div>
            <p className="text-gray-600 mb-6">Real-time liquidation risk assessment with detailed calculations</p>

            {!results ? (
              <div className="text-center py-12">
                <div className="bg-gray-100 p-6 rounded-lg inline-block mb-4">
                  <svg className="w-12 h-12 text-gray-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select market or enter position details</h3>
                <p className="text-gray-500">Choose from live market data or fill in custom parameters</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Health Status */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-900">Position Health</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getLiquidationStateBadgeClass(results.liquidationState)}`}>
                      {results.liquidationState.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {getHealthExplanation(results)}
                  </p>
                </div>

                {/* Position Overview */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-green-800">Position Type</span>
                      <div className="flex items-center">
                        <div className={`w-2 h-2 rounded-full mr-2 ${results.positionDirection === 'up' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <span className="text-sm font-semibold text-green-900">{results.positionType}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-blue-800">Unrealized PnL</span>
                      <span className={`text-sm font-semibold ${results.unrealizedPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {results.unrealizedPnL >= 0 ? '+' : ''}{formatCurrency(results.unrealizedPnL)}
                      </span>
                    </div>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-orange-800">Account Value</span>
                      <span className="text-sm font-semibold text-orange-900">{formatCurrency(results.accountValue)}</span>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-purple-800">Notional Value</span>
                      <span className="text-sm font-semibold text-purple-900">{formatCurrency(results.notionalValue)}</span>
                    </div>
                  </div>
                </div>

                {/* Margin Requirements */}
                <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                  <h3 className="font-medium text-purple-900 mb-3">Margin Requirements</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-700">Initial Margin (IMR):</span>
                      <span className="font-semibold text-purple-900">{formatCurrency(results.initialMarginRequired)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-700">Maintenance Margin (MMR):</span>
                      <span className="font-semibold text-purple-900">{formatCurrency(results.maintenanceMarginRequired)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-700">Close-out Margin (CMR):</span>
                      <span className="font-semibold text-purple-900">{formatCurrency(results.closeoutMarginRequired)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-700">Liquidation Fee (1%):</span>
                      <span className="font-semibold text-red-600">{formatCurrency(results.liquidationFee)}</span>
                    </div>
                  </div>
                </div>

                {/* Health Ratios */}
                <div className="bg-teal-50 p-4 rounded-lg border border-teal-200">
                  <h3 className="font-medium text-teal-900 mb-3">Health Ratios</h3>
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-teal-700">Initial Margin Ratio:</span>
                      <span className={`font-semibold ${results.initialMarginRatio >= 1 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatNumber(results.initialMarginRatio, 2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-teal-700">Maintenance Margin Ratio:</span>
                      <span className={`font-semibold ${results.maintenanceMarginRatio >= 1 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatNumber(results.maintenanceMarginRatio, 2)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-teal-700">Close-out Margin Ratio:</span>
                      <span className={`font-semibold ${results.closeoutMarginRatio >= 1 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatNumber(results.closeoutMarginRatio, 2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Liquidation Prices */}
                <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                  <h3 className="font-medium text-pink-900 mb-3">Liquidation Analysis</h3>
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-pink-700">Zero Price (Optimal Liquidation):</span>
                      <span className="font-semibold text-pink-900">{formatCurrency(results.zeroPrice)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-pink-700">Estimated Liquidation Price:</span>
                      <span className="font-semibold text-pink-900">{formatCurrency(results.liquidationPrice)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-pink-600 mt-2">
                    Zero price maintains constant account health ratio during liquidation
                  </p>
                </div>

                {/* Leverage Information */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-orange-800">Current Leverage</span>
                      <span className="text-sm font-semibold text-orange-900">{formatLeverage(results.currentLeverage)}</span>
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-green-800">Target Leverage</span>
                      <span className="text-sm font-semibold text-green-900">{formatLeverage(results.targetLeverage)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>Enhanced Liquidation Calculator • 43+ Live Markets • Real-time Risk Assessment • Complete Market Coverage</p>
        </div>
      </div>
    </div>
  );
};

export default EnhancedLiquidationCalculator;
