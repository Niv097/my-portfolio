import React, { useState, useEffect, useRef, useCallback } from 'react';
import { sound } from '../utils/audio';

const GLYPHS = '0123456789ABCDEF!<>-_/[]{}*^?#';

const DecryptedText = ({
  text,
  speed = 40,
  maxIterations = 10,
  className = '',
  animateOnHover = true,
  triggerOnMount = true
}) => {
  const [displayText, setDisplayText] = useState(text);
  const isScramblingRef = useRef(false);
  const intervalRef = useRef(null);

  const startScramble = useCallback(() => {
    if (isScramblingRef.current) return;
    isScramblingRef.current = true;
    sound.playClick(900);

    let iteration = 0;
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        isScramblingRef.current = false;
        setDisplayText(text);
      }

      iteration += 1 / maxIterations;
    }, speed);
  }, [text, speed, maxIterations]);

  useEffect(() => {
    if (triggerOnMount) {
      const timer = setTimeout(() => {
        startScramble();
      }, 300);
      return () => {
        clearTimeout(timer);
        clearInterval(intervalRef.current);
      };
    }
  }, [triggerOnMount, startScramble]);

  return (
    <span
      onMouseEnter={() => {
        if (animateOnHover) startScramble();
      }}
      className={`inline-block cursor-pointer select-none tabular-nums ${className}`}
      title="Hover to decrypt"
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;
