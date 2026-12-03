"use client";

import { Palette as PaletteIcon } from "lucide-react";
import { usePalette } from "./palette-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function PaletteSwitcher() {
  const { palette, setPalette, palettes } = usePalette();
  const current = palettes.find(({ id }) => id === palette) ?? palettes[0];
  const primaryPalettes = palettes.filter(({ group }) => group === "principales");
  const trendPalettes = palettes.filter(({ group }) => group === "tendencia");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Paleta de colores: ${current.name}`}
        title={`Paleta: ${current.name}`}
        className="relative grid size-8 place-items-center rounded-full border bg-card shadow-xs hover:bg-accent cursor-pointer"
      >
        <PaletteIcon className="size-3.5 text-muted-foreground" aria-hidden />
        <span
          aria-hidden
          className="absolute right-0.5 bottom-0.5 size-2 rounded-full ring-1 ring-card"
          style={{ background: current.swatch }}
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        aria-label="Paleta de colores"
        className="w-56 max-h-96 overflow-y-auto"
      >
        <DropdownMenuRadioGroup
          value={palette}
          onValueChange={(value) => {
            const selected = palettes.find(({ id }) => id === value);
            if (selected) setPalette(selected.id);
          }}
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel>Paletas de color</DropdownMenuLabel>
            {primaryPalettes.map(({ id, name, swatch }) => (
              <DropdownMenuRadioItem key={id} value={id} className="gap-2.5 py-2 text-xs cursor-pointer">
                <span
                  aria-hidden
                  className="size-3.5 shrink-0 rounded-full border border-border/80 shadow-2xs"
                  style={{ background: swatch }}
                />
                <span>{name}</span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuLabel>De moda / Tendencia</DropdownMenuLabel>
            {trendPalettes.map(({ id, name, swatch }) => (
              <DropdownMenuRadioItem key={id} value={id} className="gap-2.5 py-2 text-xs cursor-pointer">
                <span
                  aria-hidden
                  className="size-3.5 shrink-0 rounded-full border border-border/80 shadow-2xs"
                  style={{ background: swatch }}
                />
                <span>{name}</span>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuGroup>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
