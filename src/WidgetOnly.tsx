import React from 'react';
import { Widget } from './components/Widget';
import { WidgetProvider } from './context/WidgetContext';
import { WidgetConfig } from './types';

interface WidgetOnlyProps {
  config?: WidgetConfig;
}

export const WidgetOnly: React.FC<WidgetOnlyProps> = ({ config }) => {
  return (
    <WidgetProvider initialConfig={config}>
      <Widget />
    </WidgetProvider>
  );
};

export default WidgetOnly;
