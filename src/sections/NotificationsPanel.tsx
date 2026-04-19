import type { Notification, StrategySignal } from '@/types';
import {
  Bell,
  TrendingUp,
  TrendingDown,
  Target,
  AlertTriangle,
  CheckCircle2,
  CheckCheck,
  Trash2,
  Zap,
  Clock,
  AlertOctagon,
  Shield,
  DollarSign,
  Calendar
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from '@/lib/utils';
import { STRATEGY_TYPES } from '@/types';

interface NotificationsPanelProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onClearAll: () => void;
}

export function NotificationsPanel({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onClearAll,
}: NotificationsPanelProps) {
  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'breakout':
        return (
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center border-2 border-red-200">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
        );
      case 'sr_warning':
        return (
          <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center border-2 border-orange-200">
            <AlertOctagon className="w-6 h-6 text-orange-600" />
          </div>
        );
      case 'target':
        return (
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center border-2 border-green-200">
            <Target className="w-6 h-6 text-green-600" />
          </div>
        );
      case 'signal':
        return (
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center border-2 border-purple-200">
            <Bell className="w-6 h-6 text-purple-600" />
          </div>
        );
      default:
        return (
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-200">
            <Bell className="w-6 h-6 text-gray-600" />
          </div>
        );
    }
  };

  const getDirectionBadge = (signal?: StrategySignal) => {
    if (!signal) return null;
    const isBullish = signal.direction === 'bullish';
    return (
      <Badge
        variant="outline"
        className={isBullish
          ? 'border-green-400 text-green-700 bg-green-50'
          : 'border-red-400 text-red-700 bg-red-50'
        }
      >
        {isBullish ? <TrendingUp className="w-3 h-3 ml-1" /> : <TrendingDown className="w-3 h-3 ml-1" />}
        {isBullish ? 'صاعد' : 'هابط'}
      </Badge>
    );
  };

  const getStrategyBadge = (signal?: StrategySignal) => {
    if (!signal) return null;
    const strategy = STRATEGY_TYPES.find(s => s.value === signal.strategyType);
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

  return (
    <div className="frame-card overflow-hidden h-full flex flex-col">
      <div className="p-4 border-b-2 border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              الإشعارات الفورية
            </h2>
            {unreadCount > 0 && (
              <Badge className="bg-red-500 text-white animate-pulse border-0">
                {unreadCount} جديد
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={onMarkAllAsRead}
              className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-gray-200 transition-colors"
              title="تحديد الكل كمقروء"
            >
              <CheckCheck className="w-4 h-4 text-gray-600" />
            </button>
            <button
              onClick={onClearAll}
              className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center hover:bg-red-100 transition-colors"
              title="مسح الكل"
            >
              <Trash2 className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 p-3">
        <div>
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>لا توجد إشعارات</p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item-frame ${notification.type} ${!notification.read ? 'unread animate-slide-in' : ''}`}
                onClick={() => onMarkAsRead(notification.id)}
              >
                <div className="flex items-start gap-3">
                  {getNotificationIcon(notification.type)}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-bold text-gray-800 text-sm">
                        {notification.title}
                      </h4>
                      <div className="flex items-center gap-1">
                        {!notification.read && (
                          <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onMarkAsRead(notification.id);
                          }}
                          className="text-gray-400 hover:text-green-600 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-2">
                      {notification.message}
                    </p>

                    {notification.data && (
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {getStrategyBadge(notification.data)}
                        {getDirectionBadge(notification.data)}
                      </div>
                    )}

                    {/* معلومات العقد */}
                    {notification.data?.suggestedContract && (
                      <div className="bg-gray-900 p-3 rounded-lg mb-2 text-white">
                        <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                          <Shield className="w-3 h-3" />
                          العقد المقترح
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-bold">
                            {notification.data.suggestedContract.optionType === 'call' ? 'CALL' : 'PUT'} ${notification.data.suggestedContract.strikePrice.toFixed(2)}
                          </span>
                          <span className="text-yellow-400 font-bold flex items-center gap-1">
                            <DollarSign className="w-3 h-3" />
                            {notification.data.suggestedContract.currentPrice.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-gray-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {notification.data.suggestedContract.expiryDate}
                          </span>
                          <span>Vol: {notification.data.suggestedContract.impliedVolatility}%</span>
                        </div>
                      </div>
                    )}

                    {/* الأهداف */}
                    {notification.data && (
                      <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-200">
                        <div className="flex justify-between mb-1">
                          <span>سعر الدخول:</span>
                          <span className="font-bold text-gray-800">${notification.data.entryPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>الأهداف:</span>
                          <span className="font-bold text-green-600">
                            {notification.data.targets.map(t => `$${t.toFixed(2)}`).join(' → ')}
                          </span>
                        </div>
                        {notification.data.timeFrame && (
                          <div className="flex justify-between mt-1">
                            <span>الفريم:</span>
                            <span className="font-bold text-purple-600">{notification.data.timeFrame}</span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                      <Clock className="w-3 h-3" />
                      {formatDistanceToNow(notification.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      <div className="p-3 border-t-2 border-gray-100 bg-gray-50">
        <div className="flex justify-between text-xs text-gray-500">
          <span>الإجمالي: {notifications.length}</span>
          <span>غير مقروء: {unreadCount}</span>
        </div>
      </div>
    </div>
  );
}
