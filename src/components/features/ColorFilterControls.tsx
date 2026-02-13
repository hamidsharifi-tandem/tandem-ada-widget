import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { ColorFilter } from '../../types';
import { Sun, Moon, Contrast, Palette, PaintBucket, Image } from 'lucide-react';

export const ColorFilterControls: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const filters: { id: ColorFilter; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: t('noFilter'), icon: <PaintBucket className="w-5 h-5" /> },
    { id: 'dark-contrast', label: t('darkContrast'), icon: <Moon className="w-5 h-5" /> },
    { id: 'light-contrast', label: t('lightContrast'), icon: <Sun className="w-5 h-5" /> },
    { id: 'high-contrast', label: t('highContrast'), icon: <Contrast className="w-5 h-5" /> },
    { id: 'high-saturation', label: t('highSaturation'), icon: <Palette className="w-5 h-5" /> },
    { id: 'low-saturation', label: t('lowSaturation'), icon: <Palette className="w-5 h-5 opacity-50" /> },
    { id: 'monochrome', label: t('monochrome'), icon: <Image className="w-5 h-5" /> }
  ];
  
  const handleChange = (filter: ColorFilter) => {
    dispatch({ type: 'SET_COLOR_FILTER', payload: filter });
  };
  
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">
        {t('colorFilters')}
      </label>
      <div className="grid grid-cols-2 gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => handleChange(filter.id)}
            className={`
              flex items-center gap-2 py-5 px-6 rounded-lg border shadow-sm transition-all duration-200
              ${settings.colorFilter === filter.id
                ? 'bg-[#003a5d] text-white border-transparent shadow-lg'
                : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-200 hover:border-[#003a5d] hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
              }
            `}
          >
            <span className={`transition-colors duration-200 ${
              settings.colorFilter === filter.id ? 'text-white' : 'text-[#003a5d]'
            }`}>
              {filter.icon}
            </span>
            <span className="text-sm font-medium">{filter.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};