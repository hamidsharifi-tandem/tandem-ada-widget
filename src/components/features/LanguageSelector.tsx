import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Locale } from '../../types';

export const LanguageSelector: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const languages: { code: Locale; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' }
  ];
  
  const handleChange = (locale: Locale) => {
    dispatch({ type: 'SET_LOCALE', payload: locale });
  };
  
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-gray-700">
        {t('language')}
      </label>
      <div className="grid grid-cols-3 gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleChange(lang.code)}
            className={`py-4 px-6 rounded border shadow-sm transition-colors ${
              settings.locale === lang.code
                ? 'bg-blue-600 text-white border-blue-600 shadow-lg'
                : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-300 hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
            }`}
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};