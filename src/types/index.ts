export type TimeFrame = 'all' | '30s' | '1m' | '3m' | '5m' | '10m' | '15m' | '30m' | '1h';

export const TIME_FRAMES: { value: TimeFrame; label: string }[] = [
  { value: 'all', label: 'الكل' },
  { value: '30s', label: '30 ث' },
  { value: '1m', label: '1 دقيقة' },
  { value: '3m', label: '3 دقائق' },
  { value: '5m', label: '5 دقائق' },
  { value: '10m', label: '10 دقائق' },
  { value: '15m', label: '15 دقيقة' },
  { value: '30m', label: '30 دقيقة' },
  { value: '1h', label: '1 ساعة' },
];

export type StrategyType = 'range_trading' | 'springs' | 'sr_warning';

export const STRATEGY_TYPES: { value: StrategyType; label: string; color: string }[] = [
  { value: 'range_trading', label: 'تداول عرضي', color: '#6A0DAD' },
  { value: 'springs', label: 'سبرينجات', color: '#008000' },
  { value: 'sr_warning', label: 'تحذير مناطق', color: '#DC143C' },
];

export type Recommendation = 'buy' | 'hold' | 'avoid';

export type OptionType = 'call' | 'put';

export interface OptionContract {
  id: string;
  symbol: string;
  optionType: OptionType;
  strikePrice: number;
  expiryDate: string;
  currentPrice: number;
  bid: number;
  ask: number;
  volume: number;
  openInterest: number;
  impliedVolatility: number;
}

export interface Company {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  trend: 'up' | 'down' | 'neutral';
  groupId: string;
  suggestedContract?: OptionContract;
  targets: number[];
  expectedPrice: number;
  recommendation: Recommendation;
  confidence: number;
}

export interface CompanyGroup {
  id: string;
  name: string;
  companies: Company[];
}

export interface Pattern {
  id: string;
  name: string;
  nameAr: string;
  strategyType: StrategyType;
  companies: string[];
  timeFrame: TimeFrame;
  date: string;
  strength: number;
}

export interface StrategySignal {
  id: string;
  companyId: string;
  companySymbol: string;
  companyName?: string;
  strategyType: StrategyType;
  strategyName: string;
  direction: 'bullish' | 'bearish';
  entryPrice: number;
  targets: number[];
  stopLoss: number;
  timestamp: Date;
  message: string;
  isBreakout: boolean;
  timeFrame: TimeFrame;
  confidence: number;
  suggestedContract?: OptionContract;
}

export interface Notification {
  id: string;
  type: 'signal' | 'breakout' | 'target' | 'sr_warning';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  data?: StrategySignal;
}
