import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#3EB98A",
          light: "#5ECFA0",
          dark: "#2A9970",
          dim: "#0D3D2A",
          muted: "#1A5C40",
        },
      },
    },
  },
  plugins: [],
};
export default config;
