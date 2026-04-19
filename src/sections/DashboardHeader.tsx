import { BarChart3, TrendingUp, Activity, Bell, Zap, Shield, Clock, Filter } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { TimeFrame, StrategyType } from '@/types';
import { TIME_FRAMES, STRATEGY_TYPES } from '@/types';

interface DashboardHeaderProps {
  totalSignals: number;
  breakoutCount: number;
  unreadNotifications: number;
  selectedTimeFrame: TimeFrame;
  selectedStrategy: StrategyType | 'all';
  onTimeFrameChange: (tf: TimeFrame) => void;
  onStrategyChange: (s: StrategyType | 'all') => void;
}

export function DashboardHeader({ 
  totalSignals, 
  breakoutCount, 
  unreadNotifications,
  selectedTimeFrame,
  selectedStrategy,
  onTimeFrameChange,
  onStrategyChange,
}: DashboardHeaderProps) {
  return (
    <header className="header-frame">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center shadow-lg">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-800">لوحة تحكم الاستراتيجيات</h1>
              <Badge className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-xs border-0">
                <Zap className="w-3 h-3 ml-1" />
                PRO
              </Badge>
            </div>
            <p className="text-gray-500 text-sm">نظام الإشارات الفنية والتداول المتقدم</p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* اختيار الفريم الزمني */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border-2 border-gray-200 shadow-sm">
            <Clock className="w-4 h-4 text-purple-600 mr-1" />
            {TIME_FRAMES.map((tf) => (
              <button
                key={tf.value}
                onClick={() => onTimeFrameChange(tf.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  selectedTimeFrame === tf.value
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          {/* اختيار نوع الاستراتيجية */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border-2 border-gray-200 shadow-sm">
            <Filter className="w-4 h-4 text-purple-600 mr-1" />
            <button
              onClick={() => onStrategyChange('all')}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedStrategy === 'all'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              الكل
            </button>
            {STRATEGY_TYPES.map((st) => (
              <button
                key={st.value}
                onClick={() => onStrategyChange(st.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  selectedStrategy === st.value
                    ? 'text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                style={selectedStrategy === st.value ? { backgroundColor: st.color } : {}}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* إحصائيات */}
          <div className="flex items-center gap-2 bg-white rounded-xl p-2 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 px-3">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center border-2 border-purple-200">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500">الإشارات</div>
                <div className="font-bold text-gray-800 text-lg">{totalSignals}</div>
              </div>
            </div>
            
            <div className="w-px h-10 bg-gray-200"></div>
            
            <div className="flex items-center gap-2 px-3">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center border-2 border-red-200">
                <Activity className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500">اختراقات</div>
                <div className="font-bold text-gray-800 text-lg">{breakoutCount}</div>
              </div>
            </div>
          </div>

          {/* زر الإشعارات */}
          <button className="relative w-11 h-11 bg-white rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors border-2 border-gray-200 shadow-sm">
            <Bell className="w-5 h-5 text-gray-600" />
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse border-2 border-white">
                {unreadNotifications}
              </span>
            )}
          </button>

          <button className="w-11 h-11 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center shadow-lg">
            <Shield className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
