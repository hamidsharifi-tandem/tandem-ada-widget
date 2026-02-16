import React, { useState, useEffect, useCallback, useRef } from 'react';

export const ReadingGuide: React.FC = () => {
  const [position, setPosition] = useState({ top: 0 });
  const rafId = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      setPosition({ top: e.clientY });
    });
  }, []);

  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleMouseMove]);

  return (
    <>
      {/* Dark overlay - 75% darkness around */}
      <div
        className="fixed left-0 right-0 z-40 pointer-events-none"
        style={{
          top: 0,
          height: `${Math.max(0, position.top - 40)}px`,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
        }}
        aria-hidden="true"
      />

      {/* Bright reading guide in center - transparent to see page */}
      <div
        className="fixed left-0 right-0 z-40 pointer-events-none"
        style={{
          top: `${position.top - 40}px`,
          height: '80px',
          background: 'transparent',
          boxShadow: '0 0 20px rgba(255, 255, 255, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.2)',
          border: '2px solid rgba(255, 255, 255, 0.4)',
        }}
        aria-hidden="true"
      />

      {/* Dark overlay - 75% darkness below */}
      <div
        className="fixed left-0 right-0 z-40 pointer-events-none"
        style={{
          top: `${position.top + 40}px`,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
        }}
        aria-hidden="true"
      />
    </>
  );
};
