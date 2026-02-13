import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Toggle } from '../ui/Toggle';

export const CursorControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const toggleBigCursor = () => {
    dispatch({ type: 'TOGGLE_BIG_CURSOR' });
  };
  
  return (
    <div className="flex items-center justify-between">
      <label htmlFor="big-cursor" className="text-sm text-gray-700">
        {t('bigCursor')}
      </label>
      <Toggle 
        id="big-cursor"
        checked={settings.bigCursor}
        onChange={toggleBigCursor}
      />
    </div>
  );
};