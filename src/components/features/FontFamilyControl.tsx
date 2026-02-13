import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';

export const FontFamilyControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const handleChange = (value: 'default' | 'dyslexic') => {
    dispatch({ type: 'SET_FONT_FAMILY', payload: value });
  };
  
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">
        {t('fontFamily')}
      </label>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => handleChange('default')}
          className={`
            py-5 px-6 rounded-lg border shadow-sm transition-all duration-200
            ${settings.fontFamily === 'default'
              ? 'bg-[#003a5d] text-white border-transparent shadow-lg'
              : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-200 hover:border-[#003a5d] hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
            }
          `}
        >
          <span className="text-sm font-medium">{t('defaultFont')}</span>
        </button>
        
        <button
          onClick={() => handleChange('dyslexic')}
          className={`
            py-5 px-6 rounded-lg border shadow-sm transition-all duration-200
            ${settings.fontFamily === 'dyslexic'
              ? 'bg-[#003a5d] text-white border-transparent shadow-lg'
              : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-200 hover:border-[#003a5d] hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
            }
          `}
          style={{ fontFamily: 'var(--tandem-dyslexic-font)' }}
        >
          <span className="text-sm font-medium">{t('dyslexicFont')}</span>
        </button>
      </div>
    </div>
  );
};