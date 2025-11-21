import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [loaded, setLoaded] = useState(false);
  const [value, setValue] = useState(initialValue);

  // Load from storage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        setValue(JSON.parse(raw));
      }
    } catch (e) {
      console.error("Error reading localStorage:", e);
    }
    setLoaded(true);
  }, [key]);

  // Save to storage after load
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("Error writing to localStorage:", e);
    }
  }, [key, value, loaded]);

  return [value, setValue, loaded];
}
