import { useContext } from 'react';
import { WidgetContext } from '../context/WidgetContext';

export const useWidget = () => {
  const context = useContext(WidgetContext);
  if (!context) {
    throw new Error('useWidget must be used within a WidgetProvider');
  }
  return context;
};
