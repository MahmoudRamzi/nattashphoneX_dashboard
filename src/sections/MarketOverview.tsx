import type { Company, StrategySignal, StrategyType, TimeFrame } from '@/types';
import { TrendingUp, TrendingDown, Activity, BarChart3, Target, Zap, ArrowUpRight, ArrowDownRight, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useMemo } from 'react';
import { STRATEGY_TYPES } from '@/types';

interface MarketOverviewProps {
  companies: Company[];
  signals: StrategySignal[];
  selectedTimeFrame: TimeFrame;
}

export function MarketOverview({ companies, signals, selectedTimeFrame }: MarketOverviewProps) {
  const marketStats = useMemo(() => {
    const upCompanies = companies.filter(c => c.trend === 'up').length;
    const downCompanies = companies.filter(c => c.trend === 'down').length;
    
    const bullishSignals = signals.filter(s => s.direction === 'bullish').length;
    const bearishSignals = signals.filter(s => s.direction === 'bearish').length;
    const breakoutSignals = signals.filter(s => s.isBreakout).length;
    
    return {
      upCompanies,
      downCompanies,
      bullishSignals,
      bearishSignals,
      breakoutSignals,
    };
  }, [companies, signals]);

  const topGainers = useMemo(() => {
    return [...companies]
      .filter(c => c.changePercent > 0)
      .sort((a, b) => b.changePercent - a.changePercent)
      .slice(0, 3);
  }, [companies]);

  const topLosers = useMemo(() => {
    return [...companies]
      .filter(c => c.changePercent < 0)
      .sort((a, b) => a.changePercent - b.changePercent)
      .slice(0, 3);
  }, [companies]);

  const signalsByStrategy: Record<StrategyType, number> = {
    range_trading: signals.filter(s => s.strategyType === 'range_trading').length,
    springs: signals.filter(s => s.strategyType === 'springs').length,
    sr_warning: signals.filter(s => s.strategyType === 'sr_warning').length,
  };

  return (
    <div className="frame-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title-frame mb-0">
          <BarChart3 className="w-5 h-5 text-purple-600" />
          نظرة عامة على السوق
        </h2>
        <div className="flex items-center gap-2">
          <Badge className="badge-reversal-frame">
            <Clock className="w-3 h-3 ml-1" />
            {selectedTimeFrame}
          </Badge>
          <Badge className="badge-reversal-frame">
            <Zap className="w-3 h-3 ml-1" />
            {signals.length} إشارة
          </Badge>
        </div>
      </div>

      {/* إحصائيات رئيسية */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <div className="stat-card-frame green">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">الشركات الصاعدة</p>
              <p className="text-3xl font-bold text-green-600">{marketStats.upCompanies}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center border-2 border-green-200">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="stat-card-frame red">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">الشركات الهابطة</p>
              <p className="text-3xl font-bold text-red-600">{marketStats.downCompanies}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center border-2 border-red-200">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="stat-card-frame purple">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">إشارات صاعدة</p>
              <p className="text-3xl font-bold text-purple-600">{marketStats.bullishSignals}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center border-2 border-purple-200">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="stat-card-frame gold">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">اختراقات</p>
              <p className="text-3xl font-bold text-yellow-600">{marketStats.breakoutSignals}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center border-2 border-yellow-200">
              <Target className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* توزيع الاستراتيجيات */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {STRATEGY_TYPES.map((st) => (
          <div 
            key={st.value} 
            className="inner-frame"
            style={{ borderLeft: `4px solid ${st.color}` }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">{st.label}</p>
                <p className="text-2xl font-bold" style={{ color: st.color }}>
                  {signalsByStrategy[st.value]}
                </p>
              </div>
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center border-2"
                style={{ 
                  backgroundColor: `${st.color}15`,
                  borderColor: `${st.color}30`
                }}
              >
                {st.value === 'range_trading' && <Activity className="w-5 h-5" style={{ color: st.color }} />}
                {st.value === 'springs' && <Zap className="w-5 h-5" style={{ color: st.color }} />}
                {st.value === 'sr_warning' && <Target className="w-5 h-5" style={{ color: st.color }} />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* أكبر الرابحين والخاسرين */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="inner-frame">
          <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4 text-green-600" />
            أكبر الرابحين
          </h3>
          <div className="space-y-2">
            {topGainers.map((company) => (
              <div key={company.id} className="flex items-center justify-between p-2 bg-white rounded-lg border-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-xs font-bold text-green-600 border border-green-200">
                    {company.symbol.slice(0, 2)}
                  </div>
                  <span className="font-medium text-gray-800">{company.symbol}</span>
                </div>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="w-3 h-3" />
                  <span className="font-bold">+{company.changePercent.toFixed(2)}%</span>
                </div>
              </div>
            ))}
            {topGainers.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-2">لا يوجد رابحين حالياً</p>
            )}
          </div>
        </div>

        <div className="inner-frame">
          <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
            <ArrowDownRight className="w-4 h-4 text-red-600" />
            أكبر الخاسرين
          </h3>
          <div className="space-y-2">
            {topLosers.map((company) => (
              <div key={company.id} className="flex items-center justify-between p-2 bg-white rounded-lg border-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-xs font-bold text-red-600 border border-red-200">
                    {company.symbol.slice(0, 2)}
                  </div>
                  <span className="font-medium text-gray-800">{company.symbol}</span>
                </div>
                <div className="flex items-center gap-1 text-red-600">
                  <TrendingDown className="w-3 h-3" />
                  <span className="font-bold">{company.changePercent.toFixed(2)}%</span>
                </div>
              </div>
            ))}
            {topLosers.length === 0 && (
              <p className="text-sm text-gray-500 text-center py-2">لا يوجد خاسرين حالياً</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
