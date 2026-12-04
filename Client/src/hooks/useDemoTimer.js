import { useState, useEffect } from 'react';
export function useDemoTimer() {
  const [left, setLeft] = useState(600); // 10 min = 600 sec
  useEffect(() => {
    const t = setInterval(() => setLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
}