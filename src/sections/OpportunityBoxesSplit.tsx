import { useState } from 'react';
import type { StrategySignal, StrategyType } from '@/types';
import { STRATEGY_TYPES } from '@/types';
import { Target, Zap, X, ArrowUpRight, ArrowDownRight, Calendar, DollarSign, Shield, Crosshair, Clock, BarChart3, TrendingUp, TrendingDown, Timer } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface OpportunityBoxesSplitProps {
  signals: StrategySignal[];
  selectedStrategy: StrategyType | 'all';
}

function getCompanyColor(symbol: string): string {
  const colors: Record<string, string> = {
    'AAPL': '#555555', 'MSFT': '#00A4EF', 'GOOGL': '#4285F4', 'META': '#0668E1', 'NVDA': '#76B900',
    'AMD': '#ED1C24', 'INTC': '#0071C5', 'CRM': '#00A1E0', 'ADBE': '#FF0000', 'ORCL': '#F80000',
    'TSLA': '#CC0000', 'F': '#003478', 'GM': '#0057B8', 'TM': '#EB0A1E', 'XOM': '#ED1C24',
    'CVX': '#E21836', 'JPM': '#1E4D8C', 'BAC': '#012169', 'WFC': '#D71E28', 'GS': '#7399C6',
    'JNJ': '#C8102E', 'UNH': '#005A9C', 'PFE': '#0093D0', 'ABBV': '#071D49', 'AMZN': '#FF9900',
    'WMT': '#007DC6', 'COST': '#E31837', 'HD': '#F96302', 'NKE': '#111111', 'MCD': '#FFC72C',
    'NFLX': '#E50914', 'DIS': '#113CCF', 'CMCSA': '#000000', 'VZ': '#CD040B', 'T': '#00A8E0',
    'GE': '#3B7A9E', 'HON': '#D7282F', 'CAT': '#FFCC00', 'BA': '#0033A0', 'RTX': '#A89968',
    'LIN': '#00539B', 'APD': '#0053A0', 'SHW': '#8B1D41', 'FCX': '#00843D', 'NEM': '#4B7C4F',
    'AMT': '#003B5C', 'PLD': '#003B5C', 'EQIX': '#D12229', 'CCI': '#003B5C', 'PSA': '#003B5C',
    'LUV': '#304CB2', 'DAL': '#C8102E', 'UAL': '#0000FF', 'AAL': '#0078D2',
    'LRCX': '#E21837', 'KLAC': '#003B5C', 'SNOW': '#29B5E8', 'PLTR': '#1B1B1B', 'DDOG': '#632CA6',
    'COP': '#C8102E', 'EOG': '#8B1D41', 'SLB': '#003B5C', 'OXY': '#0078C1', 'MPC': '#003B5C',
    'VLO': '#0078C1', 'PSX': '#003B5C', 'WMB': '#0078C1', 'ENPH': '#E21837', 'SEDG': '#003B5C',
    'FSLR': '#F5A623', 'NEE': '#003B5C', 'DUK': '#003B5C', 'SO': '#0078C1', 'AEP': '#003B5C',
    'EXC': '#0078C1', 'SRE': '#E21837', 'PEG': '#003B5C', 'BLK': '#000000', 'AXP': '#006FCF',
    'V': '#1A1F71', 'MA': '#EB001B', 'PYPL': '#003087', 'SQ': '#00D64F', 'COF': '#003B5C',
    'USB': '#003B5C', 'PNC': '#003B5C', 'TFC': '#8B1D41', 'SCHW': '#00A3E0', 'BK': '#003B5C',
    'STT': '#003B5C', 'SPGI': '#003B5C', 'ICE': '#003B5C', 'CME': '#003B5C', 'MCO': '#003B5C',
    'AON': '#E21837', 'MDT': '#003B5C', 'SYK': '#003B5C', 'BDX': '#003B5C', 'ELV': '#003B5C',
    'HUM': '#003B5C', 'CI': '#003B5C', 'CVS': '#003B5C', 'ZTS': '#003B5C', 'ISRG': '#003B5C',
    'GILD': '#003B5C', 'AMGN': '#003B5C', 'VRTX': '#003B5C', 'REGN': '#003B5C', 'BIIB': '#003B5C',
    'LLY': '#E21837', 'MRK': '#00857C', 'BMY': '#E21837', 'LOW': '#003B5C', 'TGT': '#E21837',
    'ALK': '#0078C1', 'CZR': '#003B5C', 'MGM': '#003B5C', 'WYNN': '#003B5C',
    'MAR': '#003B5C', 'HLT': '#003B5C', 'CCL': '#003B5C', 'RCL': '#003B5C', 'NCLH': '#003B5C',
    'UBER': '#000000', 'LYFT': '#FF00BF', 'DASH': '#FF3008', 'GRAB': '#00B14F', 'ABNB': '#FF5A5F',
    'TRIP': '#00AF87', 'EXPE': '#FFC709', 'BKNG': '#003580', 'CAR': '#003B5C', 'HTZ': '#003B5C',
    'KO': '#F40009', 'PEP': '#004B93', 'PG': '#003DA5',
  };
  return colors[symbol] || '#6A0DAD';
}

function getCompanyName(symbol: string): string {
  const names: Record<string, string> = {
    'AAPL': 'Apple', 'MSFT': 'Microsoft', 'GOOGL': 'Alphabet', 'META': 'Meta', 'NVDA': 'NVIDIA',
    'AMD': 'AMD', 'INTC': 'Intel', 'CRM': 'Salesforce', 'ADBE': 'Adobe', 'ORCL': 'Oracle',
    'TSLA': 'Tesla', 'F': 'Ford', 'GM': 'GM', 'TM': 'Toyota', 'XOM': 'Exxon',
    'CVX': 'Chevron', 'JPM': 'JPMorgan', 'BAC': 'BofA', 'WFC': 'Wells Fargo', 'GS': 'Goldman',
    'JNJ': 'J&J', 'UNH': 'UnitedHealth', 'PFE': 'Pfizer', 'ABBV': 'AbbVie', 'AMZN': 'Amazon',
    'WMT': 'Walmart', 'COST': 'Costco', 'HD': 'Home Depot', 'NKE': 'Nike', 'MCD': "McDonald's",
    'NFLX': 'Netflix', 'DIS': 'Disney', 'CMCSA': 'Comcast', 'VZ': 'Verizon', 'T': 'AT&T',
    'GE': 'GE', 'HON': 'Honeywell', 'CAT': 'Caterpillar', 'BA': 'Boeing', 'RTX': 'RTX',
    'LIN': 'Linde', 'APD': 'Air Products', 'SHW': 'Sherwin', 'FCX': 'Freeport', 'NEM': 'Newmont',
    'AMT': 'Am. Tower', 'PLD': 'Prologis', 'EQIX': 'Equinix', 'CCI': 'Crown Castle', 'PSA': 'Public Storage',
    'LUV': 'Southwest', 'DAL': 'Delta', 'UAL': 'United', 'AAL': 'American',
    'LRCX': 'Lam Res.', 'KLAC': 'KLA', 'SNOW': 'Snowflake', 'PLTR': 'Palantir', 'DDOG': 'Datadog',
    'COP': 'Conoco', 'EOG': 'EOG Res.', 'SLB': 'Schlumberger', 'OXY': 'Occidental', 'MPC': 'Marathon',
    'VLO': 'Valero', 'PSX': 'Phillips 66', 'WMB': 'Williams', 'ENPH': 'Enphase', 'SEDG': 'SolarEdge',
    'FSLR': 'First Solar', 'NEE': 'NextEra', 'DUK': 'Duke', 'SO': 'Southern', 'AEP': 'AEP',
    'EXC': 'Exelon', 'SRE': 'Sempra', 'PEG': 'PSEG', 'BLK': 'BlackRock', 'AXP': 'Amex',
    'V': 'Visa', 'MA': 'Mastercard', 'PYPL': 'PayPal', 'SQ': 'Block', 'COF': 'Capital One',
    'USB': 'USBancorp', 'PNC': 'PNC', 'TFC': 'Truist', 'SCHW': 'Schwab', 'BK': 'BNY Mellon',
    'STT': 'State Street', 'SPGI': 'S&P Global', 'ICE': 'ICE', 'CME': 'CME', 'MCO': "Moody's",
    'AON': 'Aon', 'MDT': 'Medtronic', 'SYK': 'Stryker', 'BDX': 'Becton', 'ELV': 'Elevance',
    'HUM': 'Humana', 'CI': 'Cigna', 'CVS': 'CVS', 'ZTS': 'Zoetis', 'ISRG': 'Intuitive',
    'GILD': 'Gilead', 'AMGN': 'Amgen', 'VRTX': 'Vertex', 'REGN': 'Regeneron', 'BIIB': 'Biogen',
    'LLY': 'Eli Lilly', 'MRK': 'Merck', 'BMY': 'Bristol', 'LOW': "Lowe's", 'TGT': 'Target',
    'ALK': 'Alaska Air', 'CZR': 'Caesars', 'MGM': 'MGM', 'WYNN': 'Wynn',
    'MAR': 'Marriott', 'HLT': 'Hilton', 'CCL': 'Carnival', 'RCL': 'Royal Carib.', 'NCLH': 'Norwegian',
    'UBER': 'Uber', 'LYFT': 'Lyft', 'DASH': 'DoorDash', 'GRAB': 'Grab', 'ABNB': 'Airbnb',
    'TRIP': 'TripAdvisor', 'EXPE': 'Expedia', 'BKNG': 'Booking', 'CAR': 'Avis', 'HTZ': 'Hertz',
    'KO': 'Coca-Cola', 'PEP': 'Pepsi', 'PG': 'P&G',
  };
  return names[symbol] || symbol;
}

function formatTime(date: Date): string {
  return new Date(date).toLocaleTimeString('ar-SA', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

interface DetailModalProps {
  signal: StrategySignal;
  onClose: () => void;
}

function DetailModal({ signal, onClose }: DetailModalProps) {
  const strategyColor = STRATEGY_TYPES.find(s => s.value === signal.strategyType)?.color || '#6A0DAD';
  const companyColor = getCompanyColor(signal.companySymbol);
  const isBullish = signal.direction === 'bullish';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border-2 border-gray-200" onClick={e => e.stopPropagation()}>
        {/* الهيدر */}
        <div className="relative p-6" style={{ background: `linear-gradient(135deg, ${companyColor}15, ${strategyColor}10)` }}>
          <button onClick={onClose} className="absolute top-4 left-4 w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-all">
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg" style={{ backgroundColor: companyColor }}>
              {signal.companySymbol.slice(0, 2)}
            </div>
            <div>
              <h2 className="text-2xl font-black text-gray-900">{signal.companySymbol}</h2>
              <p className="text-sm text-gray-500">{getCompanyName(signal.companySymbol)}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="border-2" style={{ backgroundColor: `${strategyColor}15`, color: strategyColor, borderColor: `${strategyColor}40` }}>
                  {STRATEGY_TYPES.find(s => s.value === signal.strategyType)?.label}
                </Badge>
                <Badge className={`border-0 ${isBullish ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                  {isBullish ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
                  {isBullish ? 'صاعد' : 'هابط'}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* وقت الإشارة */}
          <div className="bg-purple-50 rounded-2xl p-4 border-2 border-purple-200 text-center">
            <p className="text-xs text-purple-600 mb-1 flex items-center justify-center gap-1">
              <Timer className="w-4 h-4" /> وقت الإشارة
            </p>
            <p className="text-2xl font-black text-purple-700">{formatTime(signal.timestamp)}</p>
          </div>

          {/* سعر الدخول والوقف */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-2xl p-4 border-2 border-gray-200 text-center">
              <p className="text-xs text-gray-500 mb-1 flex items-center justify-center gap-1"><DollarSign className="w-3 h-3" /> سعر الدخول</p>
              <p className="text-2xl font-black text-gray-900">${signal.entryPrice.toFixed(2)}</p>
            </div>
            <div className="bg-red-50 rounded-2xl p-4 border-2 border-red-200 text-center">
              <p className="text-xs text-red-500 mb-1 flex items-center justify-center gap-1"><Shield className="w-3 h-3" /> وقف الخسارة</p>
              <p className="text-2xl font-black text-red-600">${signal.stopLoss.toFixed(2)}</p>
            </div>
          </div>

          {/* الأهداف */}
          <div>
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Target className="w-5 h-5 text-purple-600" />
              الأهداف
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {signal.targets.map((target, idx) => {
                const colors = ['from-purple-500 to-purple-600', 'from-blue-500 to-blue-600', 'from-green-500 to-green-600', 'from-orange-500 to-orange-600'];
                return (
                  <div key={idx} className={`bg-gradient-to-r ${colors[idx % colors.length]} text-white rounded-2xl p-4 text-center shadow-md`}>
                    <p className="text-xs opacity-80 mb-1">الهدف {idx + 1}</p>
                    <p className="text-2xl font-black">${target.toFixed(2)}</p>
                    <p className="text-xs opacity-70 mt-1">{((target - signal.entryPrice) / signal.entryPrice * 100).toFixed(2)}%</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* العقد المقترح */}
          {signal.suggestedContract && (
            <div className={`rounded-2xl border-2 overflow-hidden ${signal.suggestedContract.optionType === 'call' ? 'border-green-400' : 'border-red-400'}`}>
              <div className={`h-1 w-full ${signal.suggestedContract.optionType === 'call' ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gradient-to-r from-red-400 to-red-600'}`} />
              <div className="p-4 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
                <h3 className="font-bold mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  العقد المقترح
                </h3>
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">النوع</span>
                    <Badge className={`font-bold ${signal.suggestedContract.optionType === 'call' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                      {signal.suggestedContract.optionType === 'call' ? 'CALL ↑' : 'PUT ↓'}
                    </Badge>
                  </div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">Strike</span><span className="font-bold">${signal.suggestedContract.strikePrice.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">الانتهاء</span><span className="font-bold flex items-center gap-1"><Calendar className="w-3 h-3" />{signal.suggestedContract.expiryDate}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400 text-sm">السعر</span><span className="font-black text-yellow-400">${signal.suggestedContract.currentPrice.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-500 bg-gray-50 p-3 rounded-xl border border-gray-200">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{signal.timeFrame}</span>
            <span className="flex items-center gap-1"><Crosshair className="w-3 h-3" />ثقة: {signal.confidence}%</span>
            {signal.isBreakout && <Badge className="bg-red-500 text-white text-xs">اختراق!</Badge>}
          </div>
        </div>
      </div>
    </div>
  );
}

export function OpportunityBoxesSplit({ signals, selectedStrategy }: OpportunityBoxesSplitProps) {
  const [selectedSignal, setSelectedSignal] = useState<StrategySignal | null>(null);

  const filteredSignals = selectedStrategy === 'all' ? signals : signals.filter(s => s.strategyType === selectedStrategy);
  const bullishSignals = filteredSignals.filter(s => s.direction === 'bullish');
  const bearishSignals = filteredSignals.filter(s => s.direction === 'bearish');

  const renderSignalBox = (signal: StrategySignal) => {
    const companyColor = getCompanyColor(signal.companySymbol);
    const companyFullName = getCompanyName(signal.companySymbol);
    const isBullish = signal.direction === 'bullish';
    const timeStr = formatTime(signal.timestamp);

    return (
      <button
        key={signal.id}
        onClick={() => setSelectedSignal(signal)}
        className={`relative rounded-2xl border-2 p-3 text-center transition-all hover:scale-105 hover:shadow-xl cursor-pointer bg-white ${
          isBullish ? 'border-green-300 hover:border-green-500' : 'border-red-300 hover:border-red-500'
        }`}
      >
        {/* لوجو الشركة */}
        <div className="mx-auto mb-2 flex flex-col items-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-base shadow-lg ring-2 ring-white"
            style={{ backgroundColor: companyColor }}
          >
            {signal.companySymbol.slice(0, 2)}
          </div>
        </div>

        {/* اسم الشركة ورمزها */}
        <p className="font-black text-gray-900 text-sm leading-tight">{signal.companySymbol}</p>
        <p className="text-[10px] text-gray-500 truncate max-w-[100px] mx-auto">{companyFullName}</p>

        {/* وقت الإشارة */}
        <div className="mt-2 flex items-center justify-center gap-1 bg-purple-50 rounded-lg py-1 px-2 border border-purple-200">
          <Timer className="w-3 h-3 text-purple-600" />
          <span className="text-[10px] font-bold text-purple-700">{timeStr}</span>
        </div>

        {/* نوع النموذج */}
        <div className="bg-gray-50 rounded-lg p-1.5 mt-2 border border-gray-200">
          <p className="text-[10px] text-gray-500">النموذج</p>
          <p className="text-[10px] font-bold text-gray-700 truncate">{signal.strategyName}</p>
        </div>

        {/* الأنماط */}
        <div className="flex items-center justify-center gap-1 mt-2">
          {signal.targets.slice(0, 4).map((_, i) => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full ${isBullish ? 'bg-green-400' : 'bg-red-400'} ring-1 ring-white`} />
          ))}
        </div>

        {/* الشكل المقترح */}
        {signal.suggestedContract && (
          <div className={`rounded-lg p-1.5 mt-2 ${signal.suggestedContract.optionType === 'call' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className="text-[9px] text-gray-500">الشكل المقترح</p>
            <p className={`text-[10px] font-black ${signal.suggestedContract.optionType === 'call' ? 'text-green-700' : 'text-red-700'}`}>
              {signal.suggestedContract.optionType === 'call' ? 'CALL' : 'PUT'} ${signal.suggestedContract.strikePrice.toFixed(0)}
            </p>
          </div>
        )}

        {/* الأهداف */}
        <div className="flex items-center justify-center gap-1 flex-wrap mt-2">
          {signal.targets.slice(0, 3).map((t, i) => (
            <span key={i} className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
              i === 0 ? 'bg-purple-100 text-purple-700' : i === 1 ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
            }`}>
              ${t.toFixed(0)}
            </span>
          ))}
        </div>

        {/* سعر */}
        <p className="text-[10px] text-gray-400 mt-1">${signal.entryPrice.toFixed(2)}</p>

        {/* إشارة الاختراق */}
        {signal.isBreakout && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <Zap className="w-3 h-3 text-white" />
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="space-y-4">
      {/* العنوان الرئيسي + الإحصائيات */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-gray-900">فرص السوق</h1>
            <p className="text-sm text-gray-500">فرص التداول مصنفة حسب الاتجاه</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="bg-green-100 text-green-700 border-2 border-green-300 px-3 py-1.5 text-sm">
            <TrendingUp className="w-4 h-4 ml-1" />
            {bullishSignals.length} صاعد
          </Badge>
          <Badge className="bg-red-100 text-red-700 border-2 border-red-300 px-3 py-1.5 text-sm">
            <TrendingDown className="w-4 h-4 ml-1" />
            {bearishSignals.length} هابط
          </Badge>
        </div>
      </div>

      {/* قسمين: يمين صاعد - يسار هابط */}
      {filteredSignals.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {/* اليمين - الصاعد */}
          <div className="frame-card p-4 border-t-4 border-t-green-500">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-green-100">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center shadow-md">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-black text-gray-900 text-lg">الفرص الصاعدة</h2>
                <p className="text-xs text-gray-500">{bullishSignals.length} فرصة</p>
              </div>
            </div>

            {bullishSignals.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {bullishSignals.map(renderSignalBox)}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm">لا توجد فرص صاعدة حالياً</p>
              </div>
            )}
          </div>

          {/* اليسار - الهابط */}
          <div className="frame-card p-4 border-t-4 border-t-red-500">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-red-100">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center shadow-md">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-black text-gray-900 text-lg">الفرص الهابطة</h2>
                <p className="text-xs text-gray-500">{bearishSignals.length} فرصة</p>
              </div>
            </div>

            {bearishSignals.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {bearishSignals.map(renderSignalBox)}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <TrendingDown className="w-12 h-12 mx-auto mb-2 opacity-30" />
                <p className="text-sm">لا توجد فرص هابطة حالياً</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="frame-card p-12 text-center">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 text-lg font-bold">لا توجد فرص متاحة حالياً</p>
          <p className="text-gray-400 text-sm mt-2">في انتظار فرص تداول جديدة...</p>
        </div>
      )}

      {/* النافذة المنبثقة */}
      {selectedSignal && (
        <DetailModal signal={selectedSignal} onClose={() => setSelectedSignal(null)} />
      )}
    </div>
  );
}
