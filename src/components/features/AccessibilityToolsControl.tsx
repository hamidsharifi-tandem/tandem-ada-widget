import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { BookOpen, ZapOff, MousePointer2 } from 'lucide-react';

export const AccessibilityToolsControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const tools = [
    {
      id: 'readingGuide',
      label: t('readingGuide'),
      icon: <BookOpen className="w-4 h-4" />,
      enabled: settings.readingGuide,
      action: () => dispatch({ type: 'TOGGLE_READING_GUIDE' })
    },
    {
      id: 'stopAnimations',
      label: t('stopAnimations'),
      icon: <ZapOff className="w-4 h-4" />,
      enabled: settings.stopAnimations,
      action: () => dispatch({ type: 'TOGGLE_STOP_ANIMATIONS' })
    },
    {
      id: 'bigCursor',
      label: t('bigCursor'),
      icon: <MousePointer2 className="w-4 h-4" />,
      enabled: settings.bigCursor,
      action: () => dispatch({ type: 'TOGGLE_BIG_CURSOR' })
    }
  ];
  
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">
        {t('tools')}
      </label>
      <div className="grid grid-cols-2 gap-2">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={tool.action}
            className={`
              flex items-center gap-2 py-2.5 px-3 rounded-lg border transition-all duration-200
              ${tool.enabled
                ? 'bg-[#003a5d] text-white border-transparent shadow-md'
                : 'bg-white text-gray-700 border-gray-200 hover:border-[#003a5d] hover:bg-[#003a5d]/5'
              }
            `}
          >
            <span className={`transition-colors duration-200 ${
              tool.enabled ? 'text-white' : 'text-[#003a5d]'
            }`}>
              {tool.icon}
            </span>
            <span className="text-sm font-medium">{tool.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
