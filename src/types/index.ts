export type Position = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export type ColorFilter = 
  | 'dark-contrast' 
  | 'light-contrast' 
  | 'high-contrast' 
  | 'high-saturation' 
  | 'low-saturation' 
  | 'monochrome' 
  | 'none';

export type Locale = 'en' | 'es' | 'fr';

export interface WidgetSettings {
  position: Position;
  fontSize: number;
  fontFamily: 'default' | 'dyslexic';
  colorFilter: ColorFilter;
  highlightHeadings: boolean;
  highlightLinks: boolean;
  readingGuide: boolean;
  stopAnimations: boolean;
  bigCursor: boolean;
  locale: Locale;
}

export interface WidgetConfig {
  position?: Position;
  locale?: Locale;
  triggerColor?: string;
  triggerSize?: 'small' | 'medium' | 'large';
  triggerIcon?: string;
  mobile?: {
    position?: Position;
    triggerSize?: 'small' | 'medium' | 'large';
  };
  theme?: {
    primaryColor?: string;
    textColor?: string;
    backgroundColor?: string;
  };
}

export type WidgetAction = 
  | { type: 'SET_POSITION'; payload: Position }
  | { type: 'INCREASE_FONT_SIZE' }
  | { type: 'DECREASE_FONT_SIZE' }
  | { type: 'SET_FONT_SIZE'; payload: number }
  | { type: 'SET_FONT_FAMILY'; payload: 'default' | 'dyslexic' }
  | { type: 'SET_COLOR_FILTER'; payload: ColorFilter }
  | { type: 'TOGGLE_HIGHLIGHT_HEADINGS' }
  | { type: 'TOGGLE_HIGHLIGHT_LINKS' }
  | { type: 'TOGGLE_READING_GUIDE' }
  | { type: 'TOGGLE_STOP_ANIMATIONS' }
  | { type: 'TOGGLE_BIG_CURSOR' }
  | { type: 'SET_LOCALE'; payload: Locale }
  | { type: 'RESET_SETTINGS' }
  | { type: 'APPLY_CONFIG'; payload: WidgetConfig };