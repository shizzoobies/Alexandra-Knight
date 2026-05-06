/** @type {import('tailwindcss').Config} */
// Midnight Muse design system tokens (dark editorial, paranormal RH romance).
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#1a1110",
        surface: "#1a1110",
        "surface-dim": "#1a1110",
        "surface-bright": "#423735",
        "surface-container-lowest": "#140c0b",
        "surface-container-low": "#231918",
        "surface-container": "#271d1c",
        "surface-container-high": "#322826",
        "surface-container-highest": "#3d3231",
        "surface-variant": "#3d3231",
        "surface-tint": "#ffb4aa",
        "on-surface": "#f1dedc",
        "on-surface-variant": "#dcc0bd",
        "on-background": "#f1dedc",
        "inverse-surface": "#f1dedc",
        "inverse-on-surface": "#392e2d",
        outline: "#a38b88",
        "outline-variant": "#554240",
        primary: "#ffb4aa",
        "on-primary": "#5f1410",
        "primary-container": "#4a0404",
        "on-primary-container": "#d26a5f",
        "inverse-primary": "#9d4139",
        "primary-fixed": "#ffdad5",
        "primary-fixed-dim": "#ffb4aa",
        "on-primary-fixed": "#410001",
        "on-primary-fixed-variant": "#7e2b23",
        secondary: "#c1c5e3",
        "on-secondary": "#2a2f47",
        "secondary-container": "#41455e",
        "on-secondary-container": "#afb3d1",
        "secondary-fixed": "#dde1ff",
        "secondary-fixed-dim": "#c1c5e3",
        "on-secondary-fixed": "#151a31",
        "on-secondary-fixed-variant": "#41455e",
        tertiary: "#a7d0b9",
        "on-tertiary": "#113727",
        "tertiary-container": "#002719",
        "on-tertiary-container": "#6a917d",
        "tertiary-fixed": "#c3ecd5",
        "tertiary-fixed-dim": "#a7d0b9",
        "on-tertiary-fixed": "#002114",
        "on-tertiary-fixed-variant": "#294e3d",
        error: "#ffb4ab",
        "on-error": "#690005",
        "error-container": "#93000a",
        "on-error-container": "#ffdad6"
      },
      fontFamily: {
        "headline-xl": ["Noto Serif", "Georgia", "serif"],
        "headline-lg": ["Noto Serif", "Georgia", "serif"],
        "headline-md": ["Noto Serif", "Georgia", "serif"],
        "body-lg": ["Be Vietnam Pro", "system-ui", "sans-serif"],
        "body-md": ["Be Vietnam Pro", "system-ui", "sans-serif"],
        "label-sm": ["Be Vietnam Pro", "system-ui", "sans-serif"]
      },
      fontSize: {
        "headline-xl": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["32px", { lineHeight: "1.2", fontWeight: "600" }],
        "headline-md": ["24px", { lineHeight: "1.3", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "1.0", letterSpacing: "0.1em", fontWeight: "600" }]
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        sm: "0.125rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem"
      },
      spacing: {
        unit: "8px",
        "stack-sm": "12px",
        "stack-md": "32px",
        "stack-lg": "80px",
        gutter: "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px"
      },
      maxWidth: {
        "container-max": "1200px"
      }
    }
  },
  plugins: []
};
