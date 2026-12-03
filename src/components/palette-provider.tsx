"use client";

import * as React from "react";
import { dashboardConfig } from "@/config/dashboard";

export type Palette =
  | "indigo"
  | "orange"
  | "blue"
  | "green"
  | "red"
  | "fuchsia"
  | "burgundy"
  | "purple"
  | "dark-green"
  | "cyan"
  | "amber"
  | "noir";

export interface PaletteOption {
  id: Palette;
  name: string;
  swatch: string;
  group: "principales" | "tendencia";
}

const palettes: PaletteOption[] = [
  { id: "indigo", name: "Índigo", swatch: "var(--brand-indigo)", group: "principales" },
  { id: "blue", name: "Azul", swatch: "var(--brand-blue)", group: "principales" },
  { id: "green", name: "Verde", swatch: "var(--brand-green)", group: "principales" },
  { id: "orange", name: "Naranja", swatch: "var(--brand-orange)", group: "principales" },
  { id: "red", name: "Rojo", swatch: "var(--brand-red)", group: "principales" },
  { id: "fuchsia", name: "Fucsia", swatch: "var(--brand-fuchsia)", group: "principales" },
  { id: "burgundy", name: "Guindo", swatch: "var(--brand-burgundy)", group: "principales" },
  { id: "purple", name: "Morado", swatch: "var(--brand-purple)", group: "principales" },
  {
    id: "dark-green",
    name: "Oscuro con verde",
    swatch: "linear-gradient(135deg, #090e0c 50%, #22c55e 50%)",
    group: "principales",
  },
  { id: "cyan", name: "Turquesa", swatch: "var(--brand-cyan)", group: "tendencia" },
  { id: "amber", name: "Dorado", swatch: "var(--brand-amber)", group: "tendencia" },
  { id: "noir", name: "Grafito Noir", swatch: "var(--brand-noir)", group: "tendencia" },
];

const legacyPaletteMap: Record<string, Palette> = {
  cobalt: "blue",
  emerald: "green",
  violet: "purple",
  coral: "red",
  zinc: "noir",
};

const storageKey = "dashboard-palette";
const paletteChange = "dashboard-palette-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(paletteChange, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(paletteChange, callback);
  };
}

const getDefaultPalette = (): Palette => dashboardConfig.defaultPalette;

function getPalette(): Palette {
  const saved = window.localStorage.getItem(storageKey);
  if (saved && saved in legacyPaletteMap) {
    return legacyPaletteMap[saved];
  }
  return palettes.find(({ id }) => id === saved)?.id ?? getDefaultPalette();
}

function setPalette(palette: Palette) {
  window.localStorage.setItem(storageKey, palette);
  window.dispatchEvent(new Event(paletteChange));
}

const PaletteContext = React.createContext<{
  palette: Palette;
  setPalette: typeof setPalette;
  palettes: PaletteOption[];
} | null>(null);

export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const palette = React.useSyncExternalStore(subscribe, getPalette, getDefaultPalette);

  React.useEffect(() => {
    document.documentElement.dataset.palette = palette;
  }, [palette]);

  return (
    <PaletteContext.Provider value={{ palette, setPalette, palettes }}>
      {children}
    </PaletteContext.Provider>
  );
}

export function usePalette() {
  const context = React.useContext(PaletteContext);
  if (!context) throw new Error("usePalette debe usarse dentro de un PaletteProvider");
  return context;
}
