// Centralized Color Configuration
// This is the single source of truth for all theme colors

export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryLight2: string;
  primaryLight3: string;
  primaryLight4: string;
  primaryLight5: string;
}

// Everyday New gold accent palette
export const defaultColors: ColorPalette = {
  primary: "#F5C542",
  primaryDark: "#D4A82E",
  primaryLight: "#FFD75A",
  primaryLight2: "#FFE48A",
  primaryLight3: "#FFF0B8",
  primaryLight4: "#FFF5CC",
  primaryLight5: "#FFFAE6",
};

// Helper function to generate color variations from a base color
export function generateColorPalette(baseColor: string): ColorPalette {
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("");
  };

  const lighten = (hex: string, percent: number) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    const amount = percent / 100;
    return rgbToHex(
      Math.min(255, Math.round(rgb.r + (255 - rgb.r) * amount)),
      Math.min(255, Math.round(rgb.g + (255 - rgb.g) * amount)),
      Math.min(255, Math.round(rgb.b + (255 - rgb.b) * amount))
    );
  };

  const darken = (hex: string, percent: number) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    const amount = percent / 100;
    return rgbToHex(
      Math.max(0, Math.round(rgb.r * (1 - amount))),
      Math.max(0, Math.round(rgb.g * (1 - amount))),
      Math.max(0, Math.round(rgb.b * (1 - amount)))
    );
  };

  return {
    primary: baseColor,
    primaryDark: darken(baseColor, 25),
    primaryLight: lighten(baseColor, 10),
    primaryLight2: lighten(baseColor, 25),
    primaryLight3: lighten(baseColor, 40),
    primaryLight4: lighten(baseColor, 50),
    primaryLight5: lighten(baseColor, 65),
  };
}

export const presetColors = [
  { name: "Gold", value: "#F5C542" },
  { name: "Champagne", value: "#E8C468" },
  { name: "Amber", value: "#F59E0B" },
  { name: "White", value: "#FFFFFF" },
  { name: "Silver", value: "#C0C0C0" },
  { name: "Emerald", value: "#2ECC71" },
  { name: "Rose", value: "#E8B4B8" },
  { name: "Slate", value: "#64748B" },
];
