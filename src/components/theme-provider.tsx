"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "medical-mint" | "midnight" | "ocean-blue" | "lavender" | "sandstone" | "rose-quartz" | "forest" | "pure-minimal";
type Appearance = "light" | "dark" | "system";
type Density = "compact" | "comfortable";

interface ThemeContextType {
  theme: Theme;
  appearance: Appearance;
  density: Density;
  setTheme: (theme: Theme) => void;
  setAppearance: (appearance: Appearance) => void;
  setDensity: (density: Density) => void;
  resolvedAppearance: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("medical-mint");
  const [appearance, setAppearanceState] = useState<Appearance>("system");
  const [density, setDensityState] = useState<Density>("comfortable");
  const [resolvedAppearance, setResolvedAppearance] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("medflow-theme") as Theme | null;
    const savedAppearance = localStorage.getItem("medflow-appearance") as Appearance | null;
    const savedDensity = localStorage.getItem("medflow-density") as Density | null;

    if (savedTheme) setThemeState(savedTheme);
    if (savedAppearance) setAppearanceState(savedAppearance);
    if (savedDensity) setDensityState(savedDensity);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const updateResolved = () => {
      if (appearance === "system") {
        setResolvedAppearance(mediaQuery.matches ? "dark" : "light");
      } else {
        setResolvedAppearance(appearance as "light" | "dark");
      }
    };
    updateResolved();
    mediaQuery.addEventListener("change", updateResolved);
    return () => mediaQuery.removeEventListener("change", updateResolved);
  }, [appearance]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-density", density);
    if (resolvedAppearance === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("medflow-theme", theme);
    localStorage.setItem("medflow-appearance", appearance);
    localStorage.setItem("medflow-density", density);
  }, [theme, appearance, density, resolvedAppearance]);

  const setTheme = (t: Theme) => setThemeState(t);
  const setAppearance = (a: Appearance) => setAppearanceState(a);
  const setDensity = (d: Density) => setDensityState(d);

  return (
    <ThemeContext.Provider
      value={{ theme, appearance, density, setTheme, setAppearance, setDensity, resolvedAppearance }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
