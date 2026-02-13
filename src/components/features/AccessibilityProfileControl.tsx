import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Heading2, Link2, BookOpen, ZapOff, MousePointer2 } from 'lucide-react';

export const AccessibilityProfileControl: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const features = [
    {
      id: 'headings',
      label: t('highlightHeadings'),
      icon: <Heading2 className="w-5 h-5" />,
      enabled: settings.highlightHeadings,
      action: () => dispatch({ type: 'TOGGLE_HIGHLIGHT_HEADINGS' })
    },
    {
      id: 'links',
      label: t('highlightLinks'),
      icon: <Link2 className="w-5 h-5" />,
      enabled: settings.highlightLinks,
      action: () => dispatch({ type: 'TOGGLE_HIGHLIGHT_LINKS' })
    },
    {
      id: 'readingGuide',
      label: t('readingGuide'),
      icon: <BookOpen className="w-5 h-5" />,
      enabled: settings.readingGuide,
      action: () => dispatch({ type: 'TOGGLE_READING_GUIDE' })
    },
    {
      id: 'stopAnimations',
      label: t('stopAnimations'),
      icon: <ZapOff className="w-5 h-5" />,
      enabled: settings.stopAnimations,
      action: () => dispatch({ type: 'TOGGLE_STOP_ANIMATIONS' })
    },
    {
      id: 'bigCursor',
      label: t('bigCursor'),
      icon: <MousePointer2 className="w-5 h-5" />,
      enabled: settings.bigCursor,
      action: () => dispatch({ type: 'TOGGLE_BIG_CURSOR' })
    }
  ];
  
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">
        {t('accessibilityProfile')}
      </label>
      <div className="grid grid-cols-2 gap-2">
        {features.map((feature) => (
          <button
            key={feature.id}
            onClick={feature.action}
            className={`
              flex items-center gap-2 py-5 px-6 rounded-lg border shadow-sm transition-all duration-200
              ${feature.enabled
                ? 'bg-[#003a5d] text-white border-transparent shadow-lg'
                : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-200 hover:border-[#003a5d] hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
              }
            `}
          >
            <span className={`transition-colors duration-200 ${
              feature.enabled ? 'text-white' : 'text-[#003a5d]'
            }`}>
              {feature.icon}
            </span>
            <span className="text-sm font-medium">{feature.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
