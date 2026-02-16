import React from 'react';
import { 
  X, 
  Type, 
  Eye,
  PaintBucket, 
  Languages, 
  RotateCcw,
  Settings2,
  ExternalLink
} from 'lucide-react';
import { useWidget } from '../hooks/useWidget';
import { getTranslation } from '../utils/translations';
import { MenuSection } from './MenuSection';
import { FontSizeControls } from './features/FontSizeControls';
import { FontFamilyControl } from './features/FontFamilyControl';
import { ColorFilterControls } from './features/ColorFilterControls';
import { AccessibilityProfileControl } from './features/AccessibilityProfileControl';
import { LanguageSelector } from './features/LanguageSelector';

interface MenuProps {
  onClose: () => void;
  closeButtonRef?: React.RefObject<HTMLButtonElement | null>;
}

export const Menu: React.FC<MenuProps> = ({ onClose, closeButtonRef }) => {
  const { settings, dispatch } = useWidget();
  const t = (key: string) => getTranslation(key, settings.locale);

  const handleReset = () => {
    dispatch({ type: 'RESET_SETTINGS' });
  };

  const getMenuPosition = () => {
    const position = settings.position;
    const baseClasses = 'absolute w-[min(550px,95vw)] bg-gradient-to-br from-slate-50 via-gray-50 to-blue-50 rounded-xl shadow-2xl border border-gray-200 overflow-hidden max-h-[85vh] flex flex-col';
    
    switch (position) {
      case 'top-left':
        return `${baseClasses} top-0 left-0 mt-16 md:left-0`;
      case 'top-right':
        return `${baseClasses} top-0 right-0 mt-16 md:right-0`;
      case 'bottom-left':
        return `${baseClasses} bottom-full left-0 mb-2 md:left-0`;
      case 'bottom-right':
        return `${baseClasses} bottom-full right-0 mb-2 md:right-0`;
      case 'center':
        return `${baseClasses} bottom-full left-1/2 -translate-x-1/2 mb-2`;
      default:
        return `${baseClasses} bottom-full right-0 mb-2 md:right-0`;
    }
  };

  return (
    <div 
      id="accessibility-menu"
      className={getMenuPosition()}
      role="dialog"
      aria-modal="true"
      aria-label={t('accessibilityOptions')}
    >
      <div className="p-4 bg-[#003a5d] text-white flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <Settings2 className="w-5 h-5" />
          <h2 className="font-bold text-lg">{t('accessibilityOptions')}</h2>
        </div>
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          aria-label={t('closeMenu')}
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <MenuSection 
          title={t('textOptions')} 
          icon={<Type className="w-5 h-5" />}
        >
          <div className="space-y-6">
            <FontSizeControls />
            <FontFamilyControl />
          </div>
        </MenuSection>
        
        <MenuSection 
          title={t('colorOptions')} 
          icon={<PaintBucket className="w-5 h-5" />}
        >
          <div className="space-y-4">
            <ColorFilterControls />
          </div>
        </MenuSection>
        
        <MenuSection 
          title={t('accessibility')} 
          icon={<Eye className="w-5 h-5" />}
        >
          <div className="space-y-4">
            <AccessibilityProfileControl />
          </div>
        </MenuSection>
        
        <MenuSection 
          title={t('language')} 
          icon={<Languages className="w-5 h-5" />}
        >
          <div className="space-y-4">
            <LanguageSelector />
          </div>
        </MenuSection>
        
        <div className="p-5 border-t border-gray-200 bg-gray-50">
          <button 
            onClick={handleReset}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium hover:shadow-sm"
            aria-label={t('resetSettings')}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('resetSettings')}</span>
          </button>
        </div>

        <div className="p-4 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
          <a 
            href={import.meta.env.VITE_TANDEM_URL || 'https://www.tandem78.com/'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] text-gray-600 hover:text-[#003a5d] transition-colors flex items-center justify-center gap-2 group"
          >
            Web Accessibility By
            <svg 
              viewBox="0 0 200 28.5" 
              className="h-[13px] w-auto opacity-70 group-hover:opacity-100 transition-opacity"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <style>{`
                  .tandem-logo-dark { fill: #003b5c; }
                  .tandem-logo-orange { fill: #ed8b00; }
                  .tandem-logo-green { fill: #658d1b; }
                `}</style>
              </defs>
              <g id="tandem-logo">
                <path id="name" className="tandem-logo-dark" d="M12.91,5.85v21.56h-5.61V5.85H0V1.15h20.26v4.71h-7.35ZM27.93,18.84c1.09-2.48,2.47-5.99,3.24-7.81.8,2.3,1.97,5.08,3.16,7.81h-6.41ZM18.33,27.44h5.86l2.03-4.63h9.78l2.12,4.63h5.86L31.24.75h-.22l-12.69,26.69ZM82.73,5.85c5.68,0,8.99,3.69,8.99,8.43s-3.31,8.43-8.91,8.43h-2.73V5.85h2.65ZM82.88,27.44c8.87,0,14.43-5.47,14.43-13.16s-5.6-13.13-14.51-13.13h-8.37v26.29h8.44ZM119.86,27.41v-4.71h-11.79v-6.34h9.53v-4.52h-9.53v-5.99h10.57V1.15h-16.17v26.26h17.38ZM144.1,12.56l-7.22,7.26-7.26-7.26v14.77h-5.35V.67h.11l12.48,12.44,12.48-12.44h.11v26.66h-5.35v-14.77ZM68.81,18.47V1.15h-5.53v11.78l5.53,5.54ZM47.05,10.03v17.38h5.49v-11.87l-5.49-5.51Z"/>
                <path id="symbol" className="tandem-logo-orange" d="M47.05,0v6.66s0,.03.02.04l21.75,21.79v-6.66s0-.03-.02-.04L47.05,0Z"/>
                <path id="explain" className="tandem-logo-green" d="M197.9,27.35c1.33,0,2.1-.61,2.1-1.63s-.61-1.36-1.59-1.75c-.77-.29-1.07-.52-1.07-.85s.38-.59.95-.59c.48,0,.95.12,1.38.35v-1.11c-.47-.19-.97-.29-1.47-.28-1.22,0-2.03.64-2.03,1.65s.58,1.4,1.57,1.76c.77.28,1.1.48,1.1.85s-.24.44-.68.51c-.16.02-.33.02-.5,0-.5-.04-.98-.18-1.42-.41v1.19c.53.21,1.1.32,1.67.32M192.6,22.6c.45-.06.86.25.93.7,0,.05,0,.1,0,.15.03.44-.3.81-.74.84-.05,0-.11,0-.16,0h-.86v-1.69h.83ZM190.57,21.59v5.65h1.19v-1.97h.81l1.01,1.98h1.28l-1.19-2.19c.67-.25,1.1-.89,1.07-1.61,0-1.21-.87-1.86-2.17-1.86h-2.01ZM184.26,24.39c.04-.96.86-1.71,1.82-1.66s1.71.86,1.66,1.83c-.04.94-.82,1.67-1.75,1.67-.96,0-1.74-.79-1.74-1.76,0-.02,0-.05,0-.07M183.04,24.39c-.01,1.63,1.3,2.97,2.93,2.98,1.63.01,2.96-1.3,2.97-2.94.01-1.63-1.3-2.97-2.93-2.98,0,0-.01,0-.02,0-1.58-.05-2.9,1.21-2.95,2.79,0,.05,0,.1,0,.14M179.71,27.32c1.33,0,2.1-.61,2.1-1.63s-.62-1.36-1.6-1.75c-.77-.29-1.07-.52-1.07-.85s.38-.59.96-.59c.48,0,.95.12,1.37.35v-1.08c-.47-.19-.97-.29-1.47-.28-1.21,0-2.03.64-2.03,1.65s.58,1.4,1.56,1.76c.78.28,1.12.48,1.12.85s-.25.44-.68.51c-.17.02-.34.02-.51,0-.49-.04-.97-.18-1.41-.41v1.19c.53.22,1.1.32,1.67.32M176.29,21.6h-1.2v5.65h1.2v-5.65ZM173.79,21.6h-1.31l-.73,1.63c-.25.56-.6,1.36-.76,1.76-.19-.55-.46-1.11-.74-1.76l-.74-1.63h-1.31l2.78,5.73h0l2.81-5.73ZM164.35,22.62c1-.08,1.87.68,1.94,1.68s-.67,1.88-1.67,1.95c-.09,0-.18,0-.27,0h-.6v-3.64h.6ZM164.35,27.26c1.56.13,2.93-1.03,3.06-2.59.13-1.56-1.02-2.93-2.58-3.07-.16-.01-.32-.01-.48,0h-1.8v5.65h1.8ZM157.76,25.41c.23-.53.53-1.28.69-1.68.17.5.43,1.09.68,1.68h-1.37ZM155.73,27.26h1.26l.44-1.02h2.11l.46,1.02h1.19l-2.74-5.74h-.05l-2.66,5.74ZM185.11,16.73v-2.29h-1.15v1.5c-.25.07-.51.11-.77.11-.97.03-1.78-.72-1.81-1.69,0-.04,0-.09,0-.13-.04-.98.73-1.8,1.7-1.83.06,0,.11,0,.17,0,.59,0,1.17.14,1.69.4v-1.12c-.55-.25-1.16-.38-1.76-.38-1.62-.1-3,1.14-3.1,2.76-.1,1.62,1.14,3.01,2.75,3.11.11,0,.23,0,.34,0,.66,0,1.32-.14,1.92-.43M178.5,17.15v-5.75h-1.19v3.21l-.36-.33-3.04-2.97h0v5.73h1.18v-3.21l.36.33,3.04,2.98h.01ZM171.82,11.4h-1.21v5.65h1.21v-5.65ZM169.32,11.4h-1.31l-.75,1.63c-.24.56-.59,1.35-.75,1.76-.2-.55-.46-1.11-.75-1.76l-.73-1.64h-1.32l2.78,5.74h0l2.83-5.73ZM162.43,11.4h-1.21v5.65h1.21v-5.65ZM159.69,17.06v-1.02h-2.16v-4.64h-1.21v5.65h3.37ZM185.93,2.21c.45-.06.86.25.93.7,0,.05,0,.1,0,.15.03.44-.3.81-.74.84-.05,0-.11,0-.16,0h-.86v-1.69h.83ZM183.9,1.19v5.66h1.18v-1.98h.82l1.01,2.03h1.27l-1.18-2.19c.69-.26,1.12-.93,1.07-1.67,0-1.21-.87-1.86-2.18-1.86h-2ZM177.58,4.07c-.07-.96.65-1.8,1.61-1.88.96-.07,1.8.65,1.87,1.61,0,.09,0,.18,0,.27.07.96-.65,1.8-1.61,1.88-.96.07-1.8-.65-1.87-1.61,0-.09,0-.18,0-.27M176.38,4.07c0,1.63,1.32,2.96,2.95,2.96s2.95-1.32,2.95-2.96-1.32-2.96-2.95-2.96-2.95,1.32-2.95,2.96M174.74,1.24h-1.21v5.61h1.21V1.24ZM171.52,6.93V1.2h-1.22v3.21l-.32-.35-3.09-2.98h0v5.76h1.18v-3.21l.36.33,3.04,2.97h.05ZM165.23,6.85v-1.02h-2.54v-1.36h2.03v-1.02h-2.03v-1.25h2.42v-1.02h-3.62v5.66h3.74ZM157.78,6.95c1.34,0,2.1-.61,2.1-1.63s-.61-1.36-1.59-1.75c-.77-.29-1.07-.52-1.07-.85s.38-.59.95-.59c.48,0,.95.12,1.38.35v-1.11c-.47-.19-.97-.29-1.47-.28-1.22,0-2.03.64-2.03,1.65s.58,1.4,1.56,1.76c.77.28,1.12.48,1.12.85s-.25.44-.69.51c-.16.02-.33.02-.5,0-.5-.04-.98-.18-1.42-.41v1.19c.53.21,1.1.32,1.67.32"/>
              </g>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};