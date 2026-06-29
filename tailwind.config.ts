import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./pages/**/*.{ts,tsx,js,jsx}",
    "./lib/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom banking palette
        "blue-25": "#EFF8FF",
        "blue-100": "#D1E9FF",
        "blue-500": "#2E90FA",
        "blue-600": "#1570EF",
        "blue-700": "#175CD3",
        "gray-25": "#FCFCFD",
        "gray-200": "#EAECF0",
        "gray-300": "#D0D5DD",
        "gray-500": "#667085",
        "gray-600": "#475467",
        "gray-700": "#344054",
        "gray-900": "#101828",
        "black-1": "#00214F",
        "black-2": "#344054",
        "sky-1": "#F0F9FF",
        "green-1": "#12B76A",
        "green-2": "#F6FEF9",
        "red-0": "#FEF3F2",
        "red-25": "#FEF3F2",
        bankGradient: "#0179FE",
        "blue-25/20": "rgba(239,248,255,0.20)",
      },
      backgroundImage: {
        "bank-gradient":
          "linear-gradient(90deg, #0179FE 0%, #4893FF 100%)",
        "gradient-mesh":
          "url('/icons/gradient-mesh.svg')",
      },
      boxShadow: {
        form: "0px 1px 2px 0px rgba(16, 24, 40, 0.05)",
        chart: "0px 1px 3px 0px rgba(16, 24, 40, 0.10), 0px 1px 2px 0px rgba(16, 24, 40, 0.06)",
        profile: "0px 12px 16px -4px rgba(16, 24, 40, 0.08), 0px 4px 6px -2px rgba(16, 24, 40, 0.03)",
        creditCard: "8px 10px 16px 0px rgba(0, 0, 0, 0.05)",
      },
      fontFamily: {
        "ibm-plex-serif": ["IBM Plex Serif", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
