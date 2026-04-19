import { useTradingData } from '@/hooks/useTradingData';
import { DashboardHeader } from '@/sections/DashboardHeader';
import { DateStrip } from '@/sections/DateStrip';
import { OpportunityBoxesSplit } from '@/sections/OpportunityBoxesSplit';
import { NotificationsPanel } from '@/sections/NotificationsPanel';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useEffect } from 'react';

function App() {
  const {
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
  } = useTradingData();

  const unreadCount = notifications.filter(n => !n.read).length;
  const breakoutCount = signals.filter(s => s.isBreakout).length;

  useEffect(() => {
    const latestNotification = notifications[0];
    if (latestNotification && !latestNotification.read) {
      if (latestNotification.type === 'breakout') {
        toast.error(latestNotification.message, { description: 'اختراق مهم', duration: 6000 });
      } else if (latestNotification.type === 'sr_warning') {
        toast.warning(latestNotification.message, { description: 'تحذير منطقة', duration: 6000 });
      } else if (latestNotification.type === 'target') {
        toast.success(latestNotification.message, { description: 'هدف محقق!', duration: 5000 });
      } else {
        toast.info(latestNotification.message, { description: 'اشارة جديدة', duration: 5000 });
      }
    }
  }, [notifications]);

  return (
    <div className="min-h-screen" dir="rtl">
      <Toaster position="top-left" richColors toastOptions={{
        style: { background: '#FFFFFF', border: '2px solid #E5E5E5', color: '#262626' },
      }} />

      <DashboardHeader
        totalSignals={signals.length}
        breakoutCount={breakoutCount}
        unreadNotifications={unreadCount}
        selectedTimeFrame={selectedTimeFrame}
        selectedStrategy={selectedStrategy}
        onTimeFrameChange={setSelectedTimeFrame}
        onStrategyChange={setSelectedStrategy}
      />

      <main className="p-4 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          {/* اليمين - الايام السابقة */}
          <div className="xl:col-span-1 order-1">
            <DateStrip dates={dates} selectedDate={selectedDate} onDateChange={setSelectedDate} />
          </div>

          {/* المنتصف - فرص السوق (صاعد + هابط) */}
          <div className="xl:col-span-9 order-2">
            <OpportunityBoxesSplit
              signals={signals}
              selectedStrategy={selectedStrategy}
            />
          </div>

          {/* اليسار - الاشعارات والتنبيهات */}
          <div className="xl:col-span-2 order-3">
            <NotificationsPanel
              notifications={notifications}
              onMarkAsRead={markNotificationAsRead}
              onMarkAllAsRead={markAllAsRead}
              onClearAll={clearNotifications}
            />
          </div>
        </div>
      </main>

      <footer className="footer-frame">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            نظام الاستراتيجيات المتقدم <span className="text-purple-600 font-bold">PRO</span> 2024
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
