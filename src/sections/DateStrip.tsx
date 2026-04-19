import { Calendar } from 'lucide-react';

interface DateStripProps {
  dates: string[];
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export function DateStrip({ dates, selectedDate, onDateChange }: DateStripProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const isToday = date.toDateString() === today.toDateString();
    
    const dayName = date.toLocaleDateString('ar-SA', { weekday: 'short' });
    const dayNum = date.getDate();
    const monthName = date.toLocaleDateString('ar-SA', { month: 'short' });
    
    return { dayName, dayNum, monthName, isToday };
  };

  return (
    <div className="frame-card p-3">
      {/* العنوان */}
      <div className="flex items-center gap-2 mb-3 pb-3 border-b-2 border-gray-100">
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center border border-purple-200">
          <Calendar className="w-4 h-4 text-purple-600" />
        </div>
        <h3 className="font-bold text-gray-800 text-sm">الأيام السابقة</h3>
      </div>
      
      {/* الأيام بشكل عمودي */}
      <div className="flex flex-col gap-2">
        {dates.map((date) => {
          const { dayName, dayNum, monthName, isToday } = formatDate(date);
          const isSelected = date === selectedDate;
          
          return (
            <button
              key={date}
              onClick={() => onDateChange(date)}
              className={`relative flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all ${
                isSelected
                  ? 'bg-purple-600 border-purple-700 text-white shadow-lg'
                  : isToday
                  ? 'bg-green-50 border-green-300 text-green-700 hover:bg-green-100'
                  : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {isToday && (
                <span className={`text-[10px] font-bold ${isSelected ? 'text-purple-200' : 'text-green-600'}`}>
                  اليوم
                </span>
              )}
              <span className={`text-xs ${isSelected ? 'text-purple-200' : 'text-gray-400'}`}>{dayName}</span>
              <span className="text-xl font-black leading-tight my-0.5">{dayNum}</span>
              <span className={`text-[10px] ${isSelected ? 'text-purple-200' : 'text-gray-400'}`}>{monthName}</span>
              
              {isSelected && (
                <div className="absolute -left-1.5 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-purple-600 rotate-45" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
