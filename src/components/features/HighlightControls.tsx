import React from 'react';
import { useWidget } from '../../hooks/useWidget';
import { getTranslation } from '../../utils/translations';
import { Heading2, Link2 } from 'lucide-react';

export const HighlightControls: React.FC = () => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);
  
  const highlights = [
    {
      id: 'headings',
      label: t('highlightHeadings'),
      icon: <Heading2 className="w-4 h-4" />,
      enabled: settings.highlightHeadings,
      action: () => dispatch({ type: 'TOGGLE_HIGHLIGHT_HEADINGS' })
    },
    {
      id: 'links',
      label: t('highlightLinks'),
      icon: <Link2 className="w-4 h-4" />,
      enabled: settings.highlightLinks,
      action: () => dispatch({ type: 'TOGGLE_HIGHLIGHT_LINKS' })
    }
  ];
  
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">
        {t('highlightOptions')}
      </label>
      <div className="grid grid-cols-2 gap-2">
        {highlights.map((highlight) => (
          <button
            key={highlight.id}
            onClick={highlight.action}
            className={`
              flex items-center gap-2 py-5 px-6 rounded-lg border shadow-sm transition-all duration-200
              ${highlight.enabled
                ? 'bg-[#003a5d] text-white border-transparent shadow-lg'
                : 'bg-gradient-to-br from-gray-100 to-gray-50 text-gray-700 border-gray-200 hover:border-[#003a5d] hover:from-gray-150 hover:to-gray-100 hover:shadow-md'
              }
            `}
          >
            <span className={`transition-colors duration-200 ${
              highlight.enabled ? 'text-white' : 'text-[#003a5d]'
            }`}>
              {highlight.icon}
            </span>
            <span className="text-sm font-medium">{highlight.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};