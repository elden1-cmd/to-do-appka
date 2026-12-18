import { useEffect, useState } from 'react';

export default function useLocalStorage(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The application remains usable if storage is unavailable.
    }
  }, [key, value]);

  return [value, setValue];
}
