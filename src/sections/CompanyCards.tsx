import type { Company, CompanyGroup } from '@/types';
import { TrendingUp, TrendingDown, Target, Calendar, DollarSign, AlertCircle, CheckCircle, XCircle, Activity, ChevronDown, ChevronLeft, Shield, Zap, Share2, TrendingUp as TrendUp } from 'lucide-react';
import { useState } from 'react';

interface CompanyCardsProps {
  companyGroups: CompanyGroup[];
}

// دالة لتوليد ألوان فريدة لكل شركة
function getCompanyColor(symbol: string): string {
  const colors: Record<string, string> = {
    'AAPL': '#555555', 'MSFT': '#00A4EF', 'GOOGL': '#4285F4', 'META': '#0668E1', 'NVDA': '#76B900',
    'AMD': '#ED1C24', 'INTC': '#0071C5', 'CRM': '#00A1E0', 'ADBE': '#FF0000', 'ORCL': '#F80000',
    'TSLA': '#CC0000', 'F': '#003478', 'GM': '#0057B8', 'TM': '#EB0A1E', 'XOM': '#ED1C24',
    'CVX': '#E21836', 'JPM': '#1E4D8C', 'BAC': '#012169', 'WFC': '#D71E28', 'GS': '#7399C6',
    'JNJ': '#C8102E', 'UNH': '#005A9C', 'PFE': '#0093D0', 'ABBV': '#071D49', 'AMZN': '#FF9900',
  };
  return colors[symbol] || '#6A0DAD';
}

export function CompanyCards({ companyGroups }: CompanyCardsProps) {
  const [expandedGroups, setExpandedGroups] = useState<string[]>(companyGroups.map(g => g.id));
  const [selectedForShare, setSelectedForShare] = useState<string | null>(null);

  const toggleGroup = (groupId: string) => {
    setExpandedGroups(prev =>
      prev.includes(groupId)
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const getTrendIcon = (trend: Company['trend']) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-5 h-5" />;
      case 'down': return <TrendingDown className="w-5 h-5" />;
      default: return <Activity className="w-5 h-5" />;
    }
  };

  const getRecommendationBadge = (rec: Company['recommendation']) => {
    switch (rec) {
      case 'buy':
        return (
          <div className="flex items-center gap-1.5 bg-green-50 border-2 border-green-400 text-green-700 px-4 py-2 rounded-xl font-bold">
            <CheckCircle className="w-5 h-5" />
            <span>اشترِ</span>
          </div>
        );
      case 'hold':
        return (
          <div className="flex items-center gap-1.5 bg-yellow-50 border-2 border-yellow-400 text-yellow-700 px-4 py-2 rounded-xl font-bold">
            <AlertCircle className="w-5 h-5" />
            <span>انتظر</span>
          </div>
        );
      case 'avoid':
        return (
          <div className="flex items-center gap-1.5 bg-red-50 border-2 border-red-400 text-red-700 px-4 py-2 rounded-xl font-bold">
            <XCircle className="w-5 h-5" />
            <span>تجنب</span>
          </div>
        );
    }
  };

  const getTargetColor = (index: number) => {
    const colors = ['bg-purple-100 text-purple-700 border-purple-300', 'bg-blue-100 text-blue-700 border-blue-300', 'bg-green-100 text-green-700 border-green-300', 'bg-orange-100 text-orange-700 border-orange-300'];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-4">
      {companyGroups.map((group) => {
        const isExpanded = expandedGroups.includes(group.id);
        const upCount = group.companies.filter(c => c.trend === 'up').length;
        const buyCount = group.companies.filter(c => c.recommendation === 'buy').length;

        return (
          <div key={group.id} className="frame-card overflow-hidden">
            {/* عنوان المجموعة */}
            <button
              onClick={() => toggleGroup(group.id)}
              className="w-full flex items-center justify-between p-4 border-b-2 border-gray-100 hover:bg-gray-50 transition-all"
            >
              <div className="flex items-center gap-3">
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-purple-600" />
                ) : (
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                )}
                <h3 className="font-bold text-gray-800 text-lg">{group.name}</h3>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                  {group.companies.length} شركة
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded-full border border-green-200">
                  {upCount} ↑
                </span>
                <span className="text-xs text-green-700 font-bold bg-green-100 px-2 py-1 rounded-full border border-green-300">
                  {buyCount} اشترِ
                </span>
              </div>
            </button>

            {/* بطاقات الشركات */}
            {isExpanded && (
              <div className="p-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {group.companies.map((company) => {
                  const companyColor = getCompanyColor(company.symbol);
                  const isShareMode = selectedForShare === company.id;

                  return (
                    <div
                      key={company.id}
                      className={`rounded-2xl border-2 overflow-hidden transition-all hover:shadow-xl ${
                        company.recommendation === 'buy'
                          ? 'border-green-300 shadow-green-100'
                          : company.recommendation === 'avoid'
                          ? 'border-red-300 shadow-red-100'
                          : 'border-yellow-300 shadow-yellow-100'
                      } ${isShareMode ? 'ring-4 ring-purple-400' : ''}`}
                    >
                      {/* الهيدر */}
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3">
                            {/* لوجو الشركة */}
                            <div
                              className="w-14 h-14 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-md"
                              style={{ backgroundColor: companyColor }}
                            >
                              {company.symbol.slice(0, 2)}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900 text-lg">{company.symbol}</h4>
                              <p className="text-xs text-gray-500">{company.name}</p>
                            </div>
                          </div>
                          <div className="text-left">
                            <div className={`flex items-center gap-1 font-bold ${company.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {getTrendIcon(company.trend)}
                              <span>{company.change > 0 ? '+' : ''}{company.changePercent.toFixed(2)}%</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          {getRecommendationBadge(company.recommendation)}
                          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-lg">
                            <Shield className="w-3 h-3" />
                            ثقة: {company.confidence}%
                          </div>
                        </div>
                      </div>

                      {/* السعر الحالي والمتوقع */}
                      <div className="p-4 border-b border-gray-100 bg-gray-50/50">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="text-center p-3 bg-white rounded-xl border-2 border-gray-200 shadow-sm">
                            <p className="text-xs text-gray-500 mb-1">السعر الحالي</p>
                            <p className="text-2xl font-black text-gray-900">${company.price.toFixed(2)}</p>
                          </div>
                          <div className="text-center p-3 bg-purple-50 rounded-xl border-2 border-purple-200 shadow-sm">
                            <p className="text-xs text-purple-600 mb-1">السعر المتوقع</p>
                            <p className="text-2xl font-black text-purple-700">${company.expectedPrice.toFixed(2)}</p>
                            <p className="text-xs font-bold text-purple-500 mt-1">
                              {((company.expectedPrice - company.price) / company.price * 100).toFixed(2)}%
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* الأهداف */}
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-3">
                          <Target className="w-5 h-5 text-purple-600" />
                          الأهداف
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {company.targets.map((target, idx) => (
                            <div key={idx} className={`${getTargetColor(idx)} border-2 rounded-xl p-2 text-center font-bold text-sm`}>
                              <span className="text-xs opacity-70">الهدف {idx + 1}</span>
                              <br />
                              <span className="text-lg">${target.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ========== بطاقة العقد المقترح - تصميم مشاركة ========== */}
                      {company.suggestedContract && (
                        <div className="p-4 bg-white">
                          {/* رأس البطاقة */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                              <Zap className="w-5 h-5 text-yellow-500" />
                              العقد المقترح
                            </div>
                            <button
                              onClick={() => setSelectedForShare(isShareMode ? null : company.id)}
                              className="text-xs bg-gray-100 hover:bg-purple-100 text-gray-600 hover:text-purple-600 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1"
                            >
                              <Share2 className="w-3 h-3" />
                              {isShareMode ? 'إلغاء' : 'مشاركة'}
                            </button>
                          </div>

                          {/* تصميم البطاقة الاحترافية */}
                          <div
                            className={`relative rounded-2xl border-2 overflow-hidden transition-all ${
                              isShareMode ? 'shadow-2xl scale-[1.02]' : 'shadow-md hover:shadow-lg'
                            } ${
                              company.suggestedContract.optionType === 'call'
                                ? 'border-green-400 bg-gradient-to-br from-green-50 via-white to-emerald-50'
                                : 'border-red-400 bg-gradient-to-br from-red-50 via-white to-orange-50'
                            }`}
                          >
                            {/* شريط علوي ملون */}
                            <div
                              className="h-2 w-full"
                              style={{
                                background: company.suggestedContract.optionType === 'call'
                                  ? 'linear-gradient(90deg, #22c55e, #16a34a, #15803d)'
                                  : 'linear-gradient(90deg, #ef4444, #dc2626, #b91c1c)'
                              }}
                            />

                            <div className="p-5">
                              {/* اللوجو ونوع العقد */}
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                  {/* لوجو كبير */}
                                  <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center font-black text-white text-2xl shadow-lg"
                                    style={{ backgroundColor: companyColor }}
                                  >
                                    {company.symbol.slice(0, 2)}
                                  </div>
                                  <div>
                                    <h5 className="font-black text-gray-900 text-xl">{company.symbol}</h5>
                                    <p className="text-xs text-gray-500">{company.name}</p>
                                  </div>
                                </div>
                                {/* نوع العقد */}
                                <div
                                  className={`px-4 py-2 rounded-xl font-black text-lg shadow-md ${
                                    company.suggestedContract.optionType === 'call'
                                      ? 'bg-green-500 text-white'
                                      : 'bg-red-500 text-white'
                                  }`}
                                >
                                  {company.suggestedContract.optionType === 'call' ? (
                                    <span className="flex items-center gap-1">
                                      <TrendUp className="w-5 h-5" />
                                      CALL
                                    </span>
                                  ) : (
                                    <span className="flex items-center gap-1">
                                      <TrendingDown className="w-5 h-5" />
                                      PUT
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* خط فاصل */}
                              <div className="border-t-2 border-dashed border-gray-200 my-4" />

                              {/* تفاصيل العقد */}
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-500 flex items-center gap-1">
                                    <Target className="w-4 h-4 text-gray-400" />
                                    سعر التنفيذ (Strike)
                                  </span>
                                  <span className="font-black text-gray-900 text-xl">
                                    ${company.suggestedContract.strikePrice.toFixed(2)}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-500 flex items-center gap-1">
                                    <Calendar className="w-4 h-4 text-gray-400" />
                                    تاريخ الانتهاء
                                  </span>
                                  <span className="font-bold text-gray-800">
                                    {company.suggestedContract.expiryDate}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-gray-500 flex items-center gap-1">
                                    <DollarSign className="w-4 h-4 text-gray-400" />
                                    سعر العقد
                                  </span>
                                  <span className="font-black text-2xl text-gray-900">
                                    ${company.suggestedContract.currentPrice.toFixed(2)}
                                  </span>
                                </div>
                              </div>

                              {/* خط فاصل */}
                              <div className="border-t-2 border-dashed border-gray-200 my-4" />

                              {/* معلومات إضافية */}
                              <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="bg-white rounded-xl p-2 border border-gray-200">
                                  <p className="text-xs text-gray-400">Bid</p>
                                  <p className="font-bold text-gray-700">${company.suggestedContract.bid.toFixed(2)}</p>
                                </div>
                                <div className="bg-white rounded-xl p-2 border border-gray-200">
                                  <p className="text-xs text-gray-400">Ask</p>
                                  <p className="font-bold text-gray-700">${company.suggestedContract.ask.toFixed(2)}</p>
                                </div>
                                <div className="bg-white rounded-xl p-2 border border-gray-200">
                                  <p className="text-xs text-gray-400">IV</p>
                                  <p className="font-bold text-gray-700">{company.suggestedContract.impliedVolatility}%</p>
                                </div>
                              </div>

                              {/* الحجم والمصلحة المفتوحة */}
                              <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                                <span>الحجم: {company.suggestedContract.volume.toLocaleString()}</span>
                                <span>الفائدة المفتوحة: {company.suggestedContract.openInterest.toLocaleString()}</span>
                              </div>

                              {/* شريط توصية الشراء */}
                              <div
                                className={`mt-4 p-3 rounded-xl text-center font-black text-lg ${
                                  company.recommendation === 'buy'
                                    ? 'bg-green-500 text-white'
                                    : company.recommendation === 'avoid'
                                    ? 'bg-red-500 text-white'
                                    : 'bg-yellow-500 text-white'
                                }`}
                              >
                                {company.recommendation === 'buy' && '✓ أنصح بالشراء'}
                                {company.recommendation === 'hold' && '⏳ انتظر'}
                                {company.recommendation === 'avoid' && '✗ تجنب'}
                              </div>
                            </div>

                            {/* تذييل البطاقة */}
                            <div
                              className="h-2 w-full"
                              style={{
                                background: company.suggestedContract.optionType === 'call'
                                  ? 'linear-gradient(90deg, #15803d, #16a34a, #22c55e)'
                                  : 'linear-gradient(90deg, #b91c1c, #dc2626, #ef4444)'
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
