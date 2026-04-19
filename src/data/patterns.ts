import type { Pattern, StrategyType, TimeFrame } from '@/types';

const timeFrames: TimeFrame[] = ['1m', '3m', '5m', '10m', '15m', '30m', '1h'];

const patternNames = [
  { name: 'Double Top', nameAr: 'قمة مزدوجة', strategy: 'range_trading' as StrategyType },
  { name: 'Double Bottom', nameAr: 'قاع مزدوج', strategy: 'range_trading' as StrategyType },
  { name: 'Head and Shoulders', nameAr: 'رأس وكتفين', strategy: 'range_trading' as StrategyType },
  { name: 'Triangle', nameAr: 'نموذج المثلث', strategy: 'range_trading' as StrategyType },
  { name: 'Rectangle', nameAr: 'نموذج المستطيل', strategy: 'range_trading' as StrategyType },
  { name: 'Spring Up', nameAr: 'سبرينج صاعد', strategy: 'springs' as StrategyType },
  { name: 'Spring Down', nameAr: 'سبرينج هابط', strategy: 'springs' as StrategyType },
  { name: 'Coil Spring', nameAr: 'سبرينج ملفوف', strategy: 'springs' as StrategyType },
  { name: 'Breakout Spring', nameAr: 'سبرينج اختراق', strategy: 'springs' as StrategyType },
  { name: 'Support Test', nameAr: 'اختبار دعم', strategy: 'sr_warning' as StrategyType },
  { name: 'Resistance Test', nameAr: 'اختبار مقاومة', strategy: 'sr_warning' as StrategyType },
  { name: 'Support Break', nameAr: 'كسر دعم', strategy: 'sr_warning' as StrategyType },
  { name: 'Resistance Break', nameAr: 'كسر مقاومة', strategy: 'sr_warning' as StrategyType },
  { name: 'False Breakout', nameAr: 'اختراق كاذب', strategy: 'sr_warning' as StrategyType },
];

const companySymbols = [
  'AAPL', 'MSFT', 'GOOGL', 'META', 'NVDA', 'AMD', 'INTC', 'CRM', 'ADBE', 'ORCL',
  'TSLA', 'F', 'GM', 'TM', 'XOM', 'CVX', 'JPM', 'BAC', 'WFC', 'GS',
  'JNJ', 'UNH', 'PFE', 'ABBV', 'AMZN', 'WMT', 'COST', 'HD', 'NKE', 'MCD',
  'NFLX', 'DIS', 'CMCSA', 'VZ', 'T', 'GE', 'HON', 'CAT', 'BA', 'RTX',
  'LIN', 'APD', 'SHW', 'FCX', 'NEM', 'AMT', 'PLD', 'EQIX', 'CCI', 'PSA',
];

export function generatePatterns(): Pattern[] {
  const patterns: Pattern[] = [];
  
  for (let i = 0; i < 30; i++) {
    const patternName = patternNames[Math.floor(Math.random() * patternNames.length)];
    const timeFrame = timeFrames[Math.floor(Math.random() * timeFrames.length)];
    const numCompanies = Math.floor(Math.random() * 3) + 1;
    const selectedCompanies: string[] = [];
    
    for (let j = 0; j < numCompanies; j++) {
      const symbol = companySymbols[Math.floor(Math.random() * companySymbols.length)];
      if (!selectedCompanies.includes(symbol)) {
        selectedCompanies.push(symbol);
      }
    }
    
    patterns.push({
      id: `pattern-${i + 1}`,
      name: patternName.name,
      nameAr: patternName.nameAr,
      strategyType: patternName.strategy,
      companies: selectedCompanies,
      timeFrame,
      date: new Date().toISOString().split('T')[0],
      strength: Math.floor(Math.random() * 40) + 60,
    });
  }
  
  return patterns;
}
