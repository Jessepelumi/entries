import { Platform } from "react-native";

export const Colors = {
  light: {
    background: "#FAFAFA",
    text: "#171717",
    foreground: "#171717",

    backgroundElement: "#F0F0F0",
    backgroundSelected: "#E0E0E0",

    textSecondary: "#737373",
    border: "#EAEAEA",

    accent: "#526F91",
    accentForeground: "#FFFFFF",

    destructive: "#DC2626",
  },

  dark: {
    background: "#000000",
    text: "#FFFFFF",
    foreground: "#FFFFFF",

    backgroundElement: "#171717",
    backgroundSelected: "#2E2E2E",

    textSecondary: "#A3A3A3",
    border: "#303030",

    accent: "#91AAC6",
    accentForeground: "#000000",

    destructive: "#F87171",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  sans: "Manrope",
  medium: "ManropeMedium",
  semibold: "ManropeSemiBold",
  bold: "ManropeBold",

  serif: Platform.select({
    ios: "ui-serif",
    default: "serif",
  }),

  mono: Platform.select({
    ios: "ui-monospace",
    default: "monospace",
  }),
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  "4xl": 48,
  "5xl": 64,
} as const;

export const BottomTabInset =
  Platform.select({
    ios: 50,
    android: 80,
  }) ?? 0;

export const MaxContentWidth = 800;
