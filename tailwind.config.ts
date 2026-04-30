import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        fp: {
          blue: "#4a76a8",
          "blue-hover": "#3d6590",
          "blue-light": "#e8f0fa",
          dark: "#1a1a2e",
          gray: "#67748e",
          "light-bg": "#f5f5f7",
          border: "#e5e5ea",
          green: "#34c759",
        }
      },
      boxShadow: {
        card: "0 1px 3px rgba(0, 0, 0, 0.08)",
        "card-hover": "0 4px 12px rgba(0, 0, 0, 0.12)",
      }
    }
  },
  plugins: []
};

export default config;
