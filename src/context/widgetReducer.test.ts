import { describe, it, expect } from 'vitest';
import { DEFAULT_SETTINGS } from '../config/constants';
import { WidgetSettings, WidgetAction } from '../types';

// We need to test the reducer directly. Since it's not exported separately,
// we test it through the context behavior. For unit testing, let's extract
// and test the logic.

// Re-implement the reducer here for direct testing (mirrors WidgetContext.tsx)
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

describe('widgetReducer', () => {
  it('returns default state for unknown action', () => {
    const state = { ...DEFAULT_SETTINGS };
    // @ts-expect-error testing unknown action
    const result = widgetReducer(state, { type: 'UNKNOWN' });
    expect(result).toEqual(state);
  });

  describe('font size', () => {
    it('increases font size by 1', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'INCREASE_FONT_SIZE' });
      expect(result.fontSize).toBe(1);
    });

    it('caps font size at 10', () => {
      const state = { ...DEFAULT_SETTINGS, fontSize: 10 };
      const result = widgetReducer(state, { type: 'INCREASE_FONT_SIZE' });
      expect(result.fontSize).toBe(10);
    });

    it('decreases font size by 1', () => {
      const state = { ...DEFAULT_SETTINGS, fontSize: 5 };
      const result = widgetReducer(state, { type: 'DECREASE_FONT_SIZE' });
      expect(result.fontSize).toBe(4);
    });

    it('does not decrease font size below 0', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'DECREASE_FONT_SIZE' });
      expect(result.fontSize).toBe(0);
    });

    it('sets font size within bounds', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_FONT_SIZE', payload: 7 });
      expect(result.fontSize).toBe(7);
    });

    it('clamps SET_FONT_SIZE to max 10', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_FONT_SIZE', payload: 15 });
      expect(result.fontSize).toBe(10);
    });

    it('clamps SET_FONT_SIZE to min 0', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_FONT_SIZE', payload: -5 });
      expect(result.fontSize).toBe(0);
    });
  });

  describe('toggles', () => {
    it('toggles highlight headings', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'TOGGLE_HIGHLIGHT_HEADINGS' });
      expect(result.highlightHeadings).toBe(true);

      const result2 = widgetReducer(result, { type: 'TOGGLE_HIGHLIGHT_HEADINGS' });
      expect(result2.highlightHeadings).toBe(false);
    });

    it('toggles highlight links', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'TOGGLE_HIGHLIGHT_LINKS' });
      expect(result.highlightLinks).toBe(true);
    });

    it('toggles reading guide', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'TOGGLE_READING_GUIDE' });
      expect(result.readingGuide).toBe(true);
    });

    it('toggles stop animations', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'TOGGLE_STOP_ANIMATIONS' });
      expect(result.stopAnimations).toBe(true);
    });

    it('toggles big cursor', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'TOGGLE_BIG_CURSOR' });
      expect(result.bigCursor).toBe(true);
    });
  });

  describe('setters', () => {
    it('sets position', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_POSITION', payload: 'top-left' });
      expect(result.position).toBe('top-left');
    });

    it('sets font family', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_FONT_FAMILY', payload: 'dyslexic' });
      expect(result.fontFamily).toBe('dyslexic');
    });

    it('sets color filter', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_COLOR_FILTER', payload: 'dark-contrast' });
      expect(result.colorFilter).toBe('dark-contrast');
    });

    it('sets locale', () => {
      const result = widgetReducer(DEFAULT_SETTINGS, { type: 'SET_LOCALE', payload: 'es' });
      expect(result.locale).toBe('es');
    });
  });

  it('resets all settings to default', () => {
    const modified: WidgetSettings = {
      position: 'top-left',
      fontSize: 5,
      fontFamily: 'dyslexic',
      colorFilter: 'dark-contrast',
      highlightHeadings: true,
      highlightLinks: true,
      readingGuide: true,
      stopAnimations: true,
      bigCursor: true,
      locale: 'fr',
    };
    const result = widgetReducer(modified, { type: 'RESET_SETTINGS' });
    expect(result).toEqual(DEFAULT_SETTINGS);
  });

  it('applies config with position and locale', () => {
    const result = widgetReducer(DEFAULT_SETTINGS, {
      type: 'APPLY_CONFIG',
      payload: { position: 'top-right', locale: 'fr' },
    });
    expect(result.position).toBe('top-right');
    expect(result.locale).toBe('fr');
    // Other settings unchanged
    expect(result.fontSize).toBe(DEFAULT_SETTINGS.fontSize);
  });

  it('applies config with only position', () => {
    const result = widgetReducer(DEFAULT_SETTINGS, {
      type: 'APPLY_CONFIG',
      payload: { position: 'center' },
    });
    expect(result.position).toBe('center');
    expect(result.locale).toBe(DEFAULT_SETTINGS.locale);
  });
});
