'use client';
import { useEffect } from 'react';

export function HashScroll() {
  useEffect(() => {
    if (!window.location.hash) return;
    const id = window.location.hash.slice(1);
    const attempt = (tries: number) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (tries > 0) {
        setTimeout(() => attempt(tries - 1), 200);
      }
    };
    setTimeout(() => attempt(5), 100);
  }, []);
  return null;
}
