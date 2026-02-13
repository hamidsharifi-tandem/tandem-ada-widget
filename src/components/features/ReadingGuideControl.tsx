import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Toggle } from '../ui/Toggle';

export const ReadingGuideControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const toggleReadingGuide = () => {
    dispatch({ type: 'TOGGLE_READING_GUIDE' });
  };
  
  return (
    <div className="flex items-center justify-between">
      <label htmlFor="reading-guide" className="text-sm text-gray-700">
        {t('readingGuide')}
      </label>
      <Toggle 
        id="reading-guide"
        checked={settings.readingGuide}
        onChange={toggleReadingGuide}
      />
    </div>
  );
};