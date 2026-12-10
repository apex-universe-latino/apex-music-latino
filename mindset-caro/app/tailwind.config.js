/** @type {import('tailwindcss').Config} */
// Mindset Caro brand (hers): "Blindaje Patrimonial" — blanco/marfil + verde profundo + champaña.
// Token names kept for minimal churn: `dark` = light surfaces, `crimson` = forest-green accent.
// Space Grotesk for display headlines + Inter for body + Space Mono for numbers/labels.
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // forest green — accents, primary buttons (name kept as `crimson` to avoid touching every class)
        crimson: { DEFAULT: '#0E4A37', dark: '#0A3528', glow: '#0E5A41', deep: '#07160F' },
        // champagne / gold — the single warm accent
        champagne: { DEFAULT: '#A9823C', bright: '#CBAE74' },
        // light surfaces (name kept as `dark`): white canvas + soft ivory bands
        dark: { DEFAULT: '#FFFFFF', light: '#F6F4EE', lighter: '#ECE6D8' },
        // ink — body text on light
        ink: { DEFAULT: '#15231C', soft: '#51605A', faint: '#8A9187' },
        bone: { DEFAULT: '#f3f1ec', warm: '#efe6e4' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
