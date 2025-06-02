
// src/contexts/ThemeContext.tsx
'use client';

import type { ReactNode } from 'react';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { themes, type Theme, type ThemeColors } from '@/lib/themes';

interface ThemeContextType {
  themeName: string;
  setTheme: (themeName: string) => void;
  currentTheme: Theme | undefined;
  availableThemes: Theme[];
}

// Default value for the context, used if a component tries to access it outside a provider.
// This helps in type-checking and can provide a non-throwing default,
// though the goal is to always have the Provider rendered.
const defaultContextValue: ThemeContextType = {
  themeName: 'default-pastel',
  setTheme: () => console.warn('ThemeProvider not yet fully initialized or used outside its Provider.'),
  currentTheme: themes.find(t => t.name === 'default-pastel'),
  availableThemes: themes,
};

const ThemeContext = createContext<ThemeContextType>(defaultContextValue);

const applyThemeVariables = (colors: ThemeColors) => {
  if (typeof document === 'undefined') return; // Guard against calling on server
  const root = document.documentElement;
  Object.entries(colors).forEach(([property, value]) => {
    root.style.setProperty(property, value);
  });
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeName, setThemeName] = useState<string>('default-pastel'); // Default theme for SSR & initial client render
  const [isMounted, setIsMounted] = useState(false);

  // Effect to handle client-side specifics: marking as mounted and loading from localStorage.
  useEffect(() => {
    setIsMounted(true);
    const storedTheme = localStorage.getItem('pixiumGameTheme');
    const themeExists = themes.find(t => t.name === storedTheme);
    if (storedTheme && themeExists) {
      setThemeName(storedTheme); // This will trigger the effect below to apply the theme
    }
    // If no valid stored theme, 'default-pastel' (from useState) will be used.
  }, []); // Runs once on component mount on the client.

  const setThemeCallback = useCallback((newThemeName: string) => {
    const themeExists = themes.find(t => t.name === newThemeName);
    if (themeExists) {
      setThemeName(newThemeName); // Update React state
      if (typeof window !== 'undefined') { // Ensure localStorage is only accessed on client
        localStorage.setItem('pixiumGameTheme', newThemeName);
      }
    }
  }, []); // No dependency on isMounted here, safe to call anytime.

  // Effect to apply theme variables to the DOM.
  // This runs when themeName changes or when the component mounts on the client.
  useEffect(() => {
    if (isMounted) { // Only apply styles on the client after it has mounted.
      const currentThemeObject = themes.find(t => t.name === themeName);
      if (currentThemeObject) {
        applyThemeVariables(currentThemeObject.colors);
        document.body.className = ''; // Clear previous theme classes from body
        document.body.classList.add(`theme-${themeName}`); // Optional: for body-specific styles if needed
      }
    }
  }, [themeName, isMounted]); // Re-run when themeName or isMounted changes.

  const currentThemeObject = themes.find(t => t.name === themeName);

  // The context value that will be provided.
  // On SSR, themeName is 'default-pastel'. currentThemeObject reflects this.
  // On client, themeName might update after localStorage is read, leading to a new contextValue.
  const contextValue: ThemeContextType = {
    themeName,
    setTheme: setThemeCallback,
    currentTheme: currentThemeObject,
    availableThemes: themes,
  };

  // Always render the Provider.
  // On SSR, it uses the 'default-pastel' state. DOM manipulation is skipped via isMounted check in useEffect.
  // On client, after useEffects run, themeName might update, re-rendering with the user's preferred theme.
  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  // Check if the context is the initial default value, which might indicate an issue if on client.
  // This specific check isn't strictly necessary if ThemeProvider always wraps, but good for debugging.
  if (context === defaultContextValue && typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    console.warn('useTheme is using the initial default context value. Ensure ThemeProvider wraps this component tree.');
  }
  // The original error ("useTheme must be used within a ThemeProvider") implies context was truly undefined.
  // By always rendering ThemeContext.Provider, context should always be an object.
  return context;
};

