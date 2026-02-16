import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useWidget } from '../hooks/useWidget';
import { Menu } from './Menu';
import { ReadingGuide } from './ReadingGuide';
import { getPositionStyles } from '../utils/positionStyles';

export const Widget: React.FC = () => {
  const { settings, isAuthorized } = useWidget();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        buttonRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        handleClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // Move focus into menu when it opens
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });
    }
  }, [isOpen]);

  if (!isAuthorized) {
    return null;
  }

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const positionStyles = getPositionStyles(settings.position);

  return (
    <>
      <div
        className={`fixed z-50 transition-all duration-300 ${positionStyles}`}
        aria-label="Accessibility Widget"
      >
        <button
          ref={buttonRef}
          className={`
            bg-[#003a5d] hover:bg-[#002e4a] text-white p-3.5 rounded-full shadow-lg
            flex items-center justify-center transition-all duration-300
            hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2
            focus:ring-offset-2 focus:ring-[#003a5d]
            ${isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}
          `}
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="accessibility-menu"
        >
          <svg
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 131.3"
            className="w-7 h-7"
          >
            <path d="M71.6 131.3c1 0 2.1-.3 3.1-.8 3.9-1.8 5.5-6.2 3.6-10.1 0 0-14.3-32.7-16.9-44.7-1-4.2-1.6-15.3-1.8-20.5 0-1.8 1-3.4 2.6-3.9l32-9.6c3.9-1 6.2-5.5 5.2-9.4-1-3.9-5.5-6.2-9.4-5.2 0 0-29.6 9.6-40.3 9.6-10.4 0-39.8-9.4-39.8-9.4-3.9-1-8.3.8-9.6 4.7-1.3 4.2 1 8.6 5.2 9.6l32 9.6c1.6.5 2.9 2.1 2.6 3.9-.3 5.2-.8 16.4-1.8 20.5-2.6 12-16.9 44.7-16.9 44.7-1.8 3.9 0 8.3 3.6 10.1 1 .5 2.1.8 3.1.8 2.9 0 5.7-1.6 6.8-4.4l15.3-31.2L64.8 127c1.3 2.7 3.9 4.3 6.8 4.3z" />
            <circle cx="50.3" cy="14.6" r="14.6" fill="#fff" />
          </svg>
        </button>

        {isOpen && (
          <div ref={menuRef}>
            <Menu onClose={handleClose} closeButtonRef={closeButtonRef} />
          </div>
        )}
      </div>

      {settings.readingGuide && <ReadingGuide />}
    </>
  );
};
