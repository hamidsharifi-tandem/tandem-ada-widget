import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Toggle } from '../ui/Toggle';

export const AnimationControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const toggleStopAnimations = () => {
    dispatch({ type: 'TOGGLE_STOP_ANIMATIONS' });
  };
  
  return (
    <div className="flex items-center justify-between">
      <label htmlFor="stop-animations" className="text-sm text-gray-700">
        {t('stopAnimations')}
      </label>
      <Toggle 
        id="stop-animations"
        checked={settings.stopAnimations}
        onChange={toggleStopAnimations}
      />
    </div>
  );
};