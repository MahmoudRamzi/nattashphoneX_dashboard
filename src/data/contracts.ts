import type { OptionContract } from '@/types';

export function generateContract(symbol: string, trend: 'up' | 'down' | 'neutral'): OptionContract {
  const optionType = trend === 'up' ? 'call' : trend === 'down' ? 'put' : Math.random() > 0.5 ? 'call' : 'put';
  const basePrice = Math.random() * 500 + 20;
  const strikePrice = Math.round(basePrice / 5) * 5;
  const currentPrice = Math.random() * 15 + 0.5;
  
  // Generate expiry date 1-4 weeks out
  const now = new Date();
  const daysToAdd = Math.floor(Math.random() * 21) + 7;
  const expiry = new Date(now.getTime() + daysToAdd * 24 * 60 * 60 * 1000);
  
  return {
    id: `contract-${symbol}-${Date.now()}`,
    symbol,
    optionType,
    strikePrice,
    expiryDate: expiry.toISOString().split('T')[0],
    currentPrice: Math.round(currentPrice * 100) / 100,
    bid: Math.round((currentPrice - 0.05) * 100) / 100,
    ask: Math.round((currentPrice + 0.05) * 100) / 100,
    volume: Math.floor(Math.random() * 5000) + 100,
    openInterest: Math.floor(Math.random() * 20000) + 500,
    impliedVolatility: Math.round((Math.random() * 40 + 20) * 10) / 10,
  };
}

export function getRecommendation(trend: 'up' | 'down' | 'neutral'): 'buy' | 'hold' | 'avoid' {
  if (trend === 'up') return Math.random() > 0.2 ? 'buy' : 'hold';
  if (trend === 'down') return Math.random() > 0.5 ? 'avoid' : 'hold';
  return 'hold';
}

export function generateTargets(price: number, trend: 'up' | 'down' | 'neutral'): number[] {
  if (trend === 'up') {
    return [
      Math.round(price * 1.02 * 100) / 100,
      Math.round(price * 1.04 * 100) / 100,
      Math.round(price * 1.06 * 100) / 100,
      Math.round(price * 1.08 * 100) / 100,
    ];
  }
  if (trend === 'down') {
    return [
      Math.round(price * 0.98 * 100) / 100,
      Math.round(price * 0.96 * 100) / 100,
      Math.round(price * 0.94 * 100) / 100,
      Math.round(price * 0.92 * 100) / 100,
    ];
  }
  return [
    Math.round(price * 1.01 * 100) / 100,
    Math.round(price * 0.99 * 100) / 100,
  ];
}

export function getExpectedPrice(price: number, trend: 'up' | 'down' | 'neutral'): number {
  if (trend === 'up') return Math.round(price * (1 + Math.random() * 0.1 + 0.03) * 100) / 100;
  if (trend === 'down') return Math.round(price * (1 - Math.random() * 0.1 - 0.03) * 100) / 100;
  return Math.round(price * 100) / 100;
}
