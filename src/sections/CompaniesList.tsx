import type { Company, CompanyGroup } from '@/types';
import { TrendingUp, TrendingDown, Minus, Search, Star, ChevronDown, ChevronLeft, Users } from 'lucide-react';
import { useState } from 'react';

interface CompaniesListProps {
  companyGroups: CompanyGroup[];
  selectedCompany: string | null;
  onSelectCompany: (id: string | null) => void;
  expandedGroups: string[];
  onToggleGroup: (groupId: string) => void;
}

export function CompaniesList({ 
  companyGroups, 
  selectedCompany, 
  onSelectCompany,
  expandedGroups,
  onToggleGroup,
}: CompaniesListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (e: React.MouseEvent, companyId: string) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(companyId) 
        ? prev.filter(id => id !== companyId)
        : [...prev, companyId]
    );
  };

  const getTrendIcon = (trend: Company['trend']) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-600" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-600';
    if (change < 0) return 'text-red-600';
    return 'text-gray-500';
  };

  const filteredGroups = companyGroups.map(group => ({
    ...group,
    companies: group.companies.filter(company => 
      company.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.name.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  })).filter(group => group.companies.length > 0);

  const totalCompanies = companyGroups.reduce((acc, g) => acc + g.companies.length, 0);

  return (
    <div className="frame-card overflow-hidden h-full flex flex-col">
      <div className="p-4 border-b-2 border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            مجموعات الشركات
          </h2>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full font-medium">
            {companyGroups.length} مجموعات | {totalCompanies} شركة
          </span>
        </div>
        
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="بحث عن شركة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-frame pr-10 text-right"
          />
        </div>
      </div>
      
      <div className="overflow-y-auto flex-1 p-2">
        {filteredGroups.map((group) => {
          const isExpanded = expandedGroups.includes(group.id);
          const upCount = group.companies.filter(c => c.trend === 'up').length;
          const downCount = group.companies.filter(c => c.trend === 'down').length;
          
          return (
            <div key={group.id} className="mb-2">
              {/* عنوان المجموعة */}
              <button
                onClick={() => onToggleGroup(group.id)}
                className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-xl border-2 border-gray-200 hover:border-purple-300 transition-all"
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-purple-600" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 text-gray-400" />
                  )}
                  <span className="font-bold text-gray-800 text-sm">{group.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-green-600 font-medium">{upCount} ↑</span>
                  <span className="text-xs text-red-600 font-medium">{downCount} ↓</span>
                  <span className="text-xs text-gray-500 bg-white px-2 py-0.5 rounded-full">
                    {group.companies.length}
                  </span>
                </div>
              </button>
              
              {/* شركات المجموعة */}
              {isExpanded && (
                <div className="mt-1 pr-2">
                  {group.companies.map((company) => (
                    <div
                      key={company.id}
                      onClick={() => onSelectCompany(company.id === selectedCompany ? null : company.id)}
                      className={`company-item-frame ${selectedCompany === company.id ? 'active' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs transition-all border-2 ${
                          selectedCompany === company.id 
                            ? 'bg-gradient-to-br from-purple-600 to-purple-800 text-white border-purple-600' 
                            : company.trend === 'up'
                              ? 'bg-green-50 text-green-600 border-green-200'
                              : company.trend === 'down'
                                ? 'bg-red-50 text-red-600 border-red-200'
                                : 'bg-gray-50 text-gray-500 border-gray-200'
                        }`}>
                          {company.symbol.slice(0, 2)}
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-gray-800 text-sm">{company.symbol}</span>
                            <button 
                              onClick={(e) => toggleFavorite(e, company.id)}
                              className="text-gray-400 hover:text-yellow-500 transition-colors"
                            >
                              <Star className={`w-3 h-3 ${favorites.includes(company.id) ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                            </button>
                          </div>
                          <div className="text-xs text-gray-500">{company.name}</div>
                        </div>
                      </div>
                      
                      <div className="text-left">
                        <div className="font-bold text-gray-800">${company.price.toFixed(2)}</div>
                        <div className={`flex items-center justify-end gap-1 text-xs ${getChangeColor(company.change)}`}>
                          {getTrendIcon(company.trend)}
                          <span className="font-medium">{company.change > 0 ? '+' : ''}{company.changePercent.toFixed(2)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="p-3 border-t-2 border-gray-100 bg-gray-50">
        <div className="flex justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            متصل
          </span>
          <span>تحديث مباشر</span>
        </div>
      </div>
    </div>
  );
}
