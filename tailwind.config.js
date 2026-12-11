/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  presets: [require("nativewind/preset")],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",

        surface: "var(--color-surface)",
        "surface-selected": "var(--color-surface-selected)",

        muted: "var(--color-muted)",
        border: "var(--color-border)",

        accent: "var(--color-accent)",
        "accent-foreground": "var(--color-accent-foreground)",

        destructive: "var(--color-destructive)",
      },

      fontFamily: {
        sans: ["Manrope"],
        "manrope-medium": ["ManropeMedium"],
        "manrope-semibold": ["ManropeSemiBold"],
        "manrope-bold": ["ManropeBold"],
      },

      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        base: "16px",
        lg: "20px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "40px",
        "4xl": "48px",
        "5xl": "64px",
      },
    },
  },

  plugins: [],
};
