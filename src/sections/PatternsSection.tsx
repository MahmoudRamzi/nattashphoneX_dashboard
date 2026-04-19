import type { Pattern, StrategyType, TimeFrame } from '@/types';
import { ArrowRightLeft, TrendingUp, AlertTriangle, Building2, Sparkles, Clock, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { STRATEGY_TYPES } from '@/types';

interface PatternsSectionProps {
  patterns: Pattern[];
  selectedTimeFrame: TimeFrame;
}

export function PatternsSection({ patterns, selectedTimeFrame }: PatternsSectionProps) {
  const getStrategyIcon = (type: StrategyType) => {
    switch (type) {
      case 'range_trading':
        return (
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center border-2 border-purple-200">
            <ArrowRightLeft className="w-6 h-6 text-purple-600" />
          </div>
        );
      case 'springs':
        return (
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center border-2 border-green-200">
            <Zap className="w-6 h-6 text-green-600" />
          </div>
        );
      case 'sr_warning':
        return (
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center border-2 border-red-200">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
        );
    }
  };

  const getStrategyBadge = (type: StrategyType) => {
    const strategy = STRATEGY_TYPES.find(s => s.value === type);
    if (!strategy) return null;
    return (
      <Badge 
        variant="secondary" 
        className="border-2"
        style={{ 
          backgroundColor: `${strategy.color}15`,
          color: strategy.color,
          borderColor: `${strategy.color}40`
        }}
      >
        {strategy.label}
      </Badge>
    );
  };

  const filteredPatterns = patterns.filter(p => p.timeFrame === selectedTimeFrame);

  const patternsByStrategy: Record<StrategyType, Pattern[]> = {
    range_trading: filteredPatterns.filter(p => p.strategyType === 'range_trading'),
    springs: filteredPatterns.filter(p => p.strategyType === 'springs'),
    sr_warning: filteredPatterns.filter(p => p.strategyType === 'sr_warning'),
  };

  return (
    <div className="frame-card p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="section-title-frame mb-0">
          <Sparkles className="w-5 h-5 text-purple-600" />
          النماذج الفنية - الفريم الحالي
        </h2>
        <div className="flex items-center gap-2">
          <Badge className="badge-reversal-frame">
            <Clock className="w-3 h-3 ml-1" />
            الفريم: {selectedTimeFrame}
          </Badge>
          <Badge variant="outline" className="border-gray-300 text-gray-600">
            {filteredPatterns.length} نموذج
          </Badge>
        </div>
      </div>

      {/* عرض النماذج مصنفة حسب الاستراتيجية */}
      {STRATEGY_TYPES.map((strategyType) => {
        const strategyPatterns = patternsByStrategy[strategyType.value];
        if (strategyPatterns.length === 0) return null;

        return (
          <div key={strategyType.value} className="mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: strategyType.color }}
              />
              <h3 className="font-bold text-gray-700">{strategyType.label}</h3>
              <Badge 
                variant="secondary" 
                className="text-xs"
                style={{ 
                  backgroundColor: `${strategyType.color}15`,
                  color: strategyType.color,
                }}
              >
                {strategyPatterns.length}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {strategyPatterns.map((pattern) => (
                <div
                  key={pattern.id}
                  className="pattern-card-frame"
                  style={{ borderLeftColor: strategyType.color }}
                >
                  <div className="flex items-start gap-3">
                    {getStrategyIcon(pattern.strategyType)}
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-bold text-gray-800">{pattern.nameAr}</h3>
                        {getStrategyBadge(pattern.strategyType)}
                      </div>
                      
                      <p className="text-xs text-gray-500 mb-2">{pattern.name}</p>
                      
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Building2 className="w-3 h-3" />
                        <span className="truncate">{pattern.companies.join(', ')}</span>
                      </div>
                      
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                          <span>قوة النموذج</span>
                          <span className="font-bold">{pattern.strength}%</span>
                        </div>
                        <div className="progress-bar-frame">
                          <div 
                            className="progress-bar-fill"
                            style={{ 
                              width: `${pattern.strength}%`,
                              backgroundColor: strategyType.color 
                            }}
                          />
                        </div>
                      </div>

                      <div className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                        <Clock className="w-3 h-3" />
                        <span>{pattern.timeFrame}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {filteredPatterns.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>لا توجد نماذج فنية لهذا الفريم</p>
        </div>
      )}
    </div>
  );
}
