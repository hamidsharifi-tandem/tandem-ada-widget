import { Position } from '../types';

export const getPositionStyles = (position: Position): string => {
  switch (position) {
    case 'top-left':
      return 'top-4 left-4';
    case 'top-right':
      return 'top-4 right-4';
    case 'bottom-left':
      return 'bottom-4 left-4';
    case 'bottom-right':
      return 'bottom-4 right-4';
    case 'center':
      return 'bottom-4 left-1/2 transform -translate-x-1/2';
    default:
      return 'bottom-4 right-4';
  }
};