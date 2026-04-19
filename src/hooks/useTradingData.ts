import { useState, useEffect, useCallback } from 'react';
import type { Pattern, StrategySignal, Notification, TimeFrame, StrategyType } from '@/types';
import { STRATEGY_TYPES } from '@/types';
import { companyGroups, allCompanies } from '@/data/companies';
import { generatePatterns } from '@/data/patterns';
import { generateContract } from '@/data/contracts';

// توليد تواريخ 5 أيام سابقة
function generateDates(): string[] {
  const dates: string[] = [];
  const today = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

export function useTradingData() {
  const [companies, setCompanies] = useState(allCompanies);
  const [patterns, setPatterns] = useState<Pattern[]>(generatePatterns());
  const [signals, setSignals] = useState<StrategySignal[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<TimeFrame>('5m');
  const [selectedStrategy, setSelectedStrategy] = useState<StrategyType | 'all'>('all');
  const [selectedDate, setSelectedDate] = useState<string>(generateDates()[0]);
  const [dates] = useState<string[]>(generateDates());

  // تحديث الأسعار
  useEffect(() => {
    const interval = setInterval(() => {
      setCompanies(prev => prev.map(company => {
        const change = (Math.random() - 0.5) * 2;
        const newPrice = Math.max(0.01, company.price + change);
        const changePercent = (change / company.price) * 100;
        const newTrend = change > 0.5 ? 'up' as const : change < -0.5 ? 'down' as const : 'neutral' as const;
        return { ...company, price: newPrice, change, changePercent, trend: newTrend };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // تحديث النماذج
  useEffect(() => {
    const interval = setInterval(() => { if (Math.random() > 0.7) setPatterns(generatePatterns()); }, 30000);
    return () => clearInterval(interval);
  }, []);

  // إنشاء إشارات
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const randomCompany = companies[Math.floor(Math.random() * companies.length)];
        const strategyType = STRATEGY_TYPES[Math.floor(Math.random() * STRATEGY_TYPES.length)].value;
        const isBreakout = Math.random() > 0.7;
        const direction = Math.random() > 0.5 ? 'bullish' : 'bearish';

        const strategyNames: Record<StrategyType, string[]> = {
          range_trading: ['تداول عرضي صاعد', 'تداول عرضي هابط', 'قمة مزدوجة', 'قاع مزدوج'],
          springs: ['سبرينج صاعد', 'سبرينج هابط', 'اختراق سبرينج', 'تراجع سبرينج'],
          sr_warning: ['تحذير دعم', 'تحذير مقاومة', 'كسر دعم', 'كسر مقاومة'],
        };
        const names = strategyNames[strategyType];
        const strategyName = names[Math.floor(Math.random() * names.length)];
        const targets = isBreakout
          ? [randomCompany.price * 1.02, randomCompany.price * 1.04]
          : [randomCompany.price * 1.02, randomCompany.price * 1.04, randomCompany.price * 1.06, randomCompany.price * 1.08];
        const timeFrames: TimeFrame[] = ['1m', '3m', '5m', '10m', '15m', '30m', '1h'];
        const timeFrame = timeFrames[Math.floor(Math.random() * timeFrames.length)];

        const newSignal: StrategySignal = {
          id: Date.now().toString(),
          companyId: randomCompany.id,
          companySymbol: randomCompany.symbol,
          strategyType,
          strategyName,
          direction,
          entryPrice: randomCompany.price,
          targets,
          stopLoss: direction === 'bullish' ? randomCompany.price * 0.98 : randomCompany.price * 1.02,
          timestamp: new Date(),
          message: `${strategyName} - ${randomCompany.symbol}`,
          isBreakout,
          timeFrame,
          confidence: Math.floor(Math.random() * 30) + 70,
          suggestedContract: generateContract(randomCompany.symbol, direction === 'bullish' ? 'up' : 'down'),
        };

        setSignals(prev => [newSignal, ...prev].slice(0, 100));

        const notificationType = strategyType === 'sr_warning' ? 'sr_warning' : isBreakout ? 'breakout' : 'signal';
        const newNotification: Notification = {
          id: Date.now().toString(),
          type: notificationType,
          title: strategyType === 'sr_warning' ? 'تحذير منطقة!' : isBreakout ? 'اختراق!' : 'إشارة جديدة',
          message: newSignal.message,
          timestamp: new Date(),
          read: false,
          data: newSignal,
        };
        setNotifications(prev => [newNotification, ...prev].slice(0, 200));
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [companies]);

  // تحقق الأهداف
  useEffect(() => {
    const interval = setInterval(() => {
      if (signals.length > 0 && Math.random() > 0.8) {
        const randomSignal = signals[Math.floor(Math.random() * signals.length)];
        const targetIndex = Math.floor(Math.random() * randomSignal.targets.length);
        const targetNotification: Notification = {
          id: (Date.now() + 1).toString(),
          type: 'target',
          title: 'هدف محقق!',
          message: `الهدف ${targetIndex + 1} لـ ${randomSignal.companySymbol} عند ${randomSignal.targets[targetIndex].toFixed(2)}`,
          timestamp: new Date(),
          read: false,
          data: randomSignal,
        };
        setNotifications(prev => [targetNotification, ...prev].slice(0, 200));
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [signals]);

  const markNotificationAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);
  const markAllAsRead = useCallback(() => { setNotifications(prev => prev.map(n => ({ ...n, read: true }))); }, []);
  const clearNotifications = useCallback(() => { setNotifications([]); }, []);

  return {
    companies,
    companyGroups,
    patterns,
    signals,
    notifications,
    selectedTimeFrame,
    selectedStrategy,
    selectedDate,
    dates,
    setSelectedTimeFrame,
    setSelectedStrategy,
    setSelectedDate,
    markNotificationAsRead,
    markAllAsRead,
    clearNotifications,
  };
}
