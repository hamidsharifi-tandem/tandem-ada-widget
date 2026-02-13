import React from 'react';
import { Plus, Minus, TextQuote } from 'lucide-react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';

export const FontSizeControls: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const increaseFontSize = () => {
    dispatch({ type: 'INCREASE_FONT_SIZE' });
  };
  
  const decreaseFontSize = () => {
    dispatch({ type: 'DECREASE_FONT_SIZE' });
  };

  const percentage = Math.round(100 + (settings.fontSize * 10));
  
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-gray-700">
          <TextQuote className="w-5 h-5 text-[#003a5d]" />
          <label className="text-sm font-medium">
            {t('fontSize')}
          </label>
        </div>
        <span className="text-sm font-medium text-[#003a5d]">
          {percentage}%
        </span>
      </div>
      
      <div className="flex items-center gap-3">
        <button
          onClick={decreaseFontSize}
          disabled={settings.fontSize === 0}
          className="bg-gradient-to-br from-gray-100 to-gray-50 hover:from-gray-150 hover:to-gray-100 text-gray-700 p-5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center group hover:shadow-lg shadow-sm disabled:hover:shadow-sm"
          aria-label={t('decreaseFontSize')}
        >
          <Minus className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
        
        <div className="relative flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-[#003a5d] rounded-full transition-all duration-300 shadow-sm" 
            style={{ width: `${(settings.fontSize / 10) * 100}%` }}
          />
        </div>
        
        <button
          onClick={increaseFontSize}
          disabled={settings.fontSize === 10}
          className="bg-gradient-to-br from-gray-100 to-gray-50 hover:from-gray-150 hover:to-gray-100 text-gray-700 p-5 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center group hover:shadow-lg shadow-sm disabled:hover:shadow-sm"
          aria-label={t('increaseFontSize')}
        >
          <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </button>
      </div>
    </div>
  );
};