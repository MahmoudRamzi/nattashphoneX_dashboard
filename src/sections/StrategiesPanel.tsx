import type { StrategySignal, StrategyType, TimeFrame } from '@/types';
import { 
  ArrowRightLeft, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  AlertCircle,
  Clock,
  DollarSign,
  Activity,
  Zap,
  BarChart3,
  AlertTriangle,
  Filter
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from '@/lib/utils';
import { STRATEGY_TYPES } from '@/types';

interface StrategiesPanelProps {
  signals: StrategySignal[];
  selectedTimeFrame: TimeFrame;
}

export function StrategiesPanel({ signals, selectedTimeFrame }: StrategiesPanelProps) {
  const filteredSignals = signals.filter(s => s.timeFrame === selectedTimeFrame);

  const signalsByStrategy: Record<StrategyType, StrategySignal[]> = {
    range_trading: filteredSignals.filter(s => s.strategyType === 'range_trading'),
    springs: filteredSignals.filter(s => s.strategyType === 'springs'),
    sr_warning: filteredSignals.filter(s => s.strategyType === 'sr_warning'),
  };

  const renderSignalCard = (signal: StrategySignal) => {
    const strategyColor = STRATEGY_TYPES.find(s => s.value === signal.strategyType)?.color || '#6A0DAD';
    
    return (
      <div 
        key={signal.id} 
        className={`signal-card-frame mb-3 ${signal.isBreakout ? 'breakout' : ''}`}
      >
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center border-2"
                style={{ 
                  backgroundColor: `${strategyColor}15`,
                  borderColor: `${strategyColor}30`,
                  color: strategyColor
                }}
              >
                {signal.direction === 'bullish' 
                  ? <TrendingUp className="w-7 h-7" /> 
                  : <TrendingDown className="w-7 h-7" />
                }
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-xl text-gray-800">{signal.companySymbol}</h3>
                  <Badge 
                    variant="secondary" 
                    className="border-2"
                    style={{ 
                      backgroundColor: `${strategyColor}15`,
                      color: strategyColor,
                      borderColor: `${strategyColor}30`
                    }}
                  >
                    {STRATEGY_TYPES.find(s => s.value === signal.strategyType)?.label}
                  </Badge>
                  {signal.isBreakout && (
                    <Badge className="badge-breakout-frame">
                      <Zap className="w-3 h-3 ml-1" />
                      اختراق!
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">{signal.strategyName}</p>
              </div>
            </div>
            
            <div className="text-left">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                {signal.timeFrame}
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                <Clock className="w-3 h-3" />
                {formatDistanceToNow(signal.timestamp)}
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-gray-50 p-3 rounded-xl border-2 border-gray-200">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <DollarSign className="w-3 h-3" />
                سعر الدخول
              </div>
              <div className="font-bold text-gray-800 text-lg">${signal.entryPrice.toFixed(2)}</div>
            </div>
            
            <div className="bg-gray-50 p-3 rounded-xl border-2 border-gray-200">
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                <Activity className="w-3 h-3" />
                وقف الخسارة
              </div>
              <div className="font-bold text-red-600 text-lg">${signal.stopLoss.toFixed(2)}</div>
            </div>
            
            <div className="bg-green-50 p-3 rounded-xl border-2 border-green-200 col-span-2">
              <div className="flex items-center gap-1 text-xs text-green-700 mb-2">
                <Target className="w-3 h-3" />
                الأهداف ({signal.targets.length})
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {signal.targets.map((target, index) => (
                  <Badge key={index} className={signal.targets.length === 2 ? 'target-2-frame' : 'target-4-frame'}>
                    الهدف {index + 1}: ${target.toFixed(2)}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {signal.confidence && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>نسبة الثقة</span>
                <span className="font-bold">{signal.confidence}%</span>
              </div>
              <div className="progress-bar-frame">
                <div 
                  className="progress-bar-fill"
                  style={{ 
                    width: `${signal.confidence}%`,
                    backgroundColor: strategyColor 
                  }}
                />
              </div>
            </div>
          )}

          {signal.isBreakout && (
            <div className="mt-3 p-3 bg-red-50 border-2 border-red-200 rounded-xl">
              <div className="flex items-center gap-2 text-red-700">
                <AlertCircle className="w-5 h-5" />
                <span className="font-bold">اختراق مهم!</span>
              </div>
              <p className="text-sm text-red-600 mt-1">
                تم اختراق مستوى مهم لـ {signal.companySymbol}. انتبه للأهداف المحددة.
              </p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* إحصائيات الاستراتيجيات */}
      <div className="grid grid-cols-3 gap-3">
        {STRATEGY_TYPES.map((st) => {
          const count = signalsByStrategy[st.value].length;
          return (
            <div 
              key={st.value} 
              className="stat-card-frame"
              style={{ borderTopColor: st.color }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500 mb-1">{st.label}</p>
                  <p className="text-2xl font-bold" style={{ color: st.color }}>{count}</p>
                </div>
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center border-2"
                  style={{ 
                    backgroundColor: `${st.color}15`,
                    borderColor: `${st.color}30`
                  }}
                >
                  {st.value === 'range_trading' && <ArrowRightLeft className="w-6 h-6" style={{ color: st.color }} />}
                  {st.value === 'springs' && <Zap className="w-6 h-6" style={{ color: st.color }} />}
                  {st.value === 'sr_warning' && <AlertTriangle className="w-6 h-6" style={{ color: st.color }} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* الإشارات مصنفة */}
      <div className="frame-card overflow-hidden">
        <div className="p-4 border-b-2 border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-600" />
              الإشارات الحية
            </h3>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-gray-300 text-gray-600">
                <Filter className="w-3 h-3 ml-1" />
                {selectedTimeFrame}
              </Badge>
              <Badge variant="outline" className="border-gray-300 text-gray-600">
                {filteredSignals.length} إشارة
              </Badge>
            </div>
          </div>
        </div>
        
        <ScrollArea className="h-[400px] p-4">
          {filteredSignals.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>لا توجد إشارات لهذا الفريم</p>
              <p className="text-sm">في انتظار فرص تداول جديدة...</p>
            </div>
          ) : (
            STRATEGY_TYPES.map((st) => {
              const strategySignals = signalsByStrategy[st.value];
              if (strategySignals.length === 0) return null;
              
              return (
                <div key={st.value} className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: st.color }}
                    />
                    <h4 className="font-bold text-gray-700 text-sm">{st.label}</h4>
                    <Badge 
                      variant="secondary" 
                      className="text-xs"
                      style={{ 
                        backgroundColor: `${st.color}15`,
                        color: st.color,
                      }}
                    >
                      {strategySignals.length}
                    </Badge>
                  </div>
                  {strategySignals.map(renderSignalCard)}
                </div>
              );
            })
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
