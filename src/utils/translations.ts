import { Locale } from '../types';

type TranslationKey = 
  | 'accessibilityOptions'
  | 'closeMenu'
  | 'textOptions'
  | 'colorOptions'
  | 'accessibility'
  | 'accessibilityProfile'
  | 'tools'
  | 'accessibilityTools'
  | 'language'
  | 'resetSettings'
  | 'fontSize'
  | 'increaseFontSize'
  | 'decreaseFontSize'
  | 'fontFamily'
  | 'defaultFont'
  | 'dyslexicFont'
  | 'colorFilters'
  | 'noFilter'
  | 'darkContrast'
  | 'lightContrast'
  | 'highContrast'
  | 'highSaturation'
  | 'lowSaturation'
  | 'monochrome'
  | 'highlightOptions'
  | 'highlightHeadings'
  | 'highlightLinks'
  | 'readingGuide'
  | 'stopAnimations'
  | 'bigCursor';

const translations: Record<Locale, Record<TranslationKey, string>> = {
  en: {
    accessibilityOptions: 'Accessibility Adjustments',
    closeMenu: 'Close Menu',
    textOptions: 'Text Options',
    colorOptions: 'Color Options',
    accessibility: 'Choose the Right Accessibility Profile for You',
    accessibilityProfile: 'Accessibility Features',
    tools: 'Tools',
    accessibilityTools: 'Accessibility Tools',
    language: 'Language',
    resetSettings: 'Reset All Settings',
    fontSize: 'Font Size',
    increaseFontSize: 'Increase Font Size',
    decreaseFontSize: 'Decrease Font Size',
    fontFamily: 'Font Family',
    defaultFont: 'Default',
    dyslexicFont: 'Dyslexic Friendly',
    colorFilters: 'Color Filters',
    noFilter: 'None',
    darkContrast: 'Dark Contrast',
    lightContrast: 'Light Contrast',
    highContrast: 'High Contrast',
    highSaturation: 'High Saturation',
    lowSaturation: 'Low Saturation',
    monochrome: 'Monochrome',
    highlightOptions: 'Highlight Options',
    highlightHeadings: 'Highlight Headings',
    highlightLinks: 'Highlight Links',
    readingGuide: 'Reading Guide',
    stopAnimations: 'Stop Animations',
    bigCursor: 'Big Cursor'
  },
  es: {
    accessibilityOptions: 'Ajustes de Accesibilidad',
    closeMenu: 'Cerrar Menú',
    textOptions: 'Opciones de Texto',
    colorOptions: 'Opciones de Color',
    accessibility: 'Elige el Perfil de Accesibilidad Adecuado para Ti',
    accessibilityProfile: 'Características de Accesibilidad',
    tools: 'Herramientas',
    accessibilityTools: 'Herramientas de Accesibilidad',
    language: 'Idioma',
    resetSettings: 'Restablecer Ajustes',
    fontSize: 'Tamaño de Fuente',
    increaseFontSize: 'Aumentar Tamaño de Fuente',
    decreaseFontSize: 'Disminuir Tamaño de Fuente',
    fontFamily: 'Tipo de Fuente',
    defaultFont: 'Predeterminada',
    dyslexicFont: 'Para Dislexia',
    colorFilters: 'Filtros de Color',
    noFilter: 'Ninguno',
    darkContrast: 'Contraste Oscuro',
    lightContrast: 'Contraste Claro',
    highContrast: 'Alto Contraste',
    highSaturation: 'Alta Saturación',
    lowSaturation: 'Baja Saturación',
    monochrome: 'Monocromático',
    highlightOptions: 'Opciones de Resaltado',
    highlightHeadings: 'Resaltar Encabezados',
    highlightLinks: 'Resaltar Enlaces',
    readingGuide: 'Guía de Lectura',
    stopAnimations: 'Detener Animaciones',
    bigCursor: 'Cursor Grande'
  },
  fr: {
    accessibilityOptions: 'Réglages d\'Accessibilité',
    closeMenu: 'Fermer le Menu',
    textOptions: 'Options de Texte',
    colorOptions: 'Options de Couleur',
    accessibility: 'Choisissez le Profil d\'Accessibilité qui Vous Convient',
    accessibilityProfile: 'Caractéristiques d\'Accessibilité',
    tools: 'Outils',
    accessibilityTools: 'Outils d\'Accessibilité',
    language: 'Langue',
    resetSettings: 'Réinitialiser les Paramètres',
    fontSize: 'Taille de Police',
    increaseFontSize: 'Augmenter la Taille',
    decreaseFontSize: 'Diminuer la Taille',
    fontFamily: 'Police de Caractères',
    defaultFont: 'Par Défaut',
    dyslexicFont: 'Pour Dyslexie',
    colorFilters: 'Filtres de Couleur',
    noFilter: 'Aucun',
    darkContrast: 'Contraste Foncé',
    lightContrast: 'Contraste Clair',
    highContrast: 'Contraste Élevé',
    highSaturation: 'Saturation Élevée',
    lowSaturation: 'Saturation Basse',
    monochrome: 'Monochrome',
    highlightOptions: 'Options de Surbrillance',
    highlightHeadings: 'Surligner les Titres',
    highlightLinks: 'Surligner les Liens',
    readingGuide: 'Guide de Lecture',
    stopAnimations: 'Arrêter les Animations',
    bigCursor: 'Grand Curseur'
  }
};

export const getTranslation = (key: string, locale: Locale): string => {
  const translationKey = key as TranslationKey;
  return translations[locale]?.[translationKey] || translations.en[translationKey] || key;
};