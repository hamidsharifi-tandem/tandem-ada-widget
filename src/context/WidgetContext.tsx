import React, { createContext, useReducer, useEffect, useRef, ReactNode } from 'react';
import Cookies from 'js-cookie';
import { WidgetSettings, WidgetAction, WidgetConfig } from '../types';
import { DEFAULT_SETTINGS } from '../config/constants';
import { validateDomain } from '../utils/domainValidator';

interface WidgetContextProps {
  settings: WidgetSettings;
  dispatch: React.Dispatch<WidgetAction>;
  isAuthorized: boolean;
}

interface WidgetProviderProps {
  children: ReactNode;
  initialConfig?: WidgetConfig;
}

const WidgetContext = createContext<WidgetContextProps | undefined>(undefined);

export { WidgetContext };

const SETTINGS_KEY = 'tandem-ada-settings';
const COOKIE_EXPIRY = 365; // Days

const widgetReducer = (state: WidgetSettings, action: WidgetAction): WidgetSettings => {
  switch (action.type) {
    case 'SET_POSITION':
      return { ...state, position: action.payload };
    case 'INCREASE_FONT_SIZE':
      return { ...state, fontSize: Math.min(state.fontSize + 1, 10) };
    case 'DECREASE_FONT_SIZE':
      return { ...state, fontSize: Math.max(state.fontSize - 1, 0) };
    case 'SET_FONT_SIZE':
      return { ...state, fontSize: Math.max(0, Math.min(action.payload, 10)) };
    case 'SET_FONT_FAMILY':
      return { ...state, fontFamily: action.payload };
    case 'SET_COLOR_FILTER':
      return { ...state, colorFilter: action.payload };
    case 'TOGGLE_HIGHLIGHT_HEADINGS':
      return { ...state, highlightHeadings: !state.highlightHeadings };
    case 'TOGGLE_HIGHLIGHT_LINKS':
      return { ...state, highlightLinks: !state.highlightLinks };
    case 'TOGGLE_READING_GUIDE':
      return { ...state, readingGuide: !state.readingGuide };
    case 'TOGGLE_STOP_ANIMATIONS':
      return { ...state, stopAnimations: !state.stopAnimations };
    case 'TOGGLE_BIG_CURSOR':
      return { ...state, bigCursor: !state.bigCursor };
    case 'SET_LOCALE':
      return { ...state, locale: action.payload };
    case 'RESET_SETTINGS':
      return DEFAULT_SETTINGS;
    case 'APPLY_CONFIG':
      return {
        ...state,
        ...(action.payload.position && { position: action.payload.position }),
        ...(action.payload.locale && { locale: action.payload.locale })
      };
    default:
      return state;
  }
};

export const WidgetProvider: React.FC<WidgetProviderProps> = ({ children, initialConfig }) => {
  const loadSettings = (): WidgetSettings => {
    try {
      const savedSettings = localStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        return JSON.parse(savedSettings);
      }

      const cookieSettings = Cookies.get(SETTINGS_KEY);
      if (cookieSettings) {
        return JSON.parse(cookieSettings);
      }

      return {
        ...DEFAULT_SETTINGS,
        ...(initialConfig?.position && { position: initialConfig.position }),
        ...(initialConfig?.locale && { locale: initialConfig.locale })
      };
    } catch (error) {
      console.error('Error loading settings:', error);
      return DEFAULT_SETTINGS;
    }
  };

  const [settings, dispatch] = useReducer(widgetReducer, loadSettings());
  const [isAuthorized, setIsAuthorized] = React.useState(false);
  const prevConfigRef = useRef(initialConfig);

  useEffect(() => {
    let cancelled = false;

    const checkAuthorization = async () => {
      const authorized = await validateDomain();
      if (!cancelled) {
        setIsAuthorized(authorized);
      }
    };

    checkAuthorization();

    return () => {
      cancelled = true;
    };
  }, []);

  // Only dispatch APPLY_CONFIG when initialConfig actually changes by value
  useEffect(() => {
    if (!initialConfig) return;
    const prev = prevConfigRef.current;
    if (
      prev?.position !== initialConfig.position ||
      prev?.locale !== initialConfig.locale
    ) {
      dispatch({ type: 'APPLY_CONFIG', payload: initialConfig });
    }
    prevConfigRef.current = initialConfig;
  }, [initialConfig]);

  useEffect(() => {
    try {
      const settingsString = JSON.stringify(settings);

      try {
        localStorage.setItem(SETTINGS_KEY, settingsString);
      } catch (e) {
        console.warn('localStorage not available:', e);
      }

      Cookies.set(SETTINGS_KEY, settingsString, {
        expires: COOKIE_EXPIRY,
        sameSite: 'strict',
        secure: window.location.protocol === 'https:'
      });
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  }, [settings]);

  useEffect(() => {
    if (!isAuthorized) return;

    document.documentElement.style.setProperty('--tandem-font-scale', `${1 + settings.fontSize * 0.1}`);

    if (settings.fontFamily === 'dyslexic') {
      document.documentElement.classList.add('tandem-dyslexic-font');
    } else {
      document.documentElement.classList.remove('tandem-dyslexic-font');
    }

    document.documentElement.classList.remove(
      'tandem-dark-contrast',
      'tandem-light-contrast',
      'tandem-high-contrast',
      'tandem-high-saturation',
      'tandem-low-saturation',
      'tandem-monochrome'
    );

    if (settings.colorFilter !== 'none') {
      document.documentElement.classList.add(`tandem-${settings.colorFilter}`);
    }

    document.body.classList.remove(
      'tandem-highlight-headings',
      'tandem-highlight-links',
      'tandem-stop-animations',
      'tandem-big-cursor'
    );

    if (settings.highlightHeadings) {
      document.body.classList.add('tandem-highlight-headings');
    }

    if (settings.highlightLinks) {
      document.body.classList.add('tandem-highlight-links');
    }

    if (settings.stopAnimations) {
      document.body.classList.add('tandem-stop-animations');
    }

    if (settings.bigCursor) {
      document.body.classList.add('tandem-big-cursor');
    }

  }, [settings, isAuthorized]);

  return (
    <WidgetContext.Provider value={{ settings, dispatch, isAuthorized }}>
      {children}
    </WidgetContext.Provider>
  );
};
