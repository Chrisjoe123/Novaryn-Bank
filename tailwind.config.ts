import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx,js,jsx}",
    "./components/**/*.{ts,tsx,js,jsx}",
    "./pages/**/*.{ts,tsx,js,jsx}",
    "./lib/**/*.{ts,tsx,js,jsx}",
    "./constants/**/*.{ts,tsx,js,jsx}",
  ],
  safelist: [
    // Transaction category / status badge classes used dynamically from constants/index.ts
    "border-pink-600", "bg-pink-500", "text-pink-700", "bg-inherit",
    "border-success-600", "bg-green-600", "text-success-700",
    "border-red-700", "bg-red-700", "text-red-700",
    "border-[#F2F4F7]", "bg-gray-500", "text-[#344054]", "bg-[#F2F4F7]",
    "border-[#12B76A]", "bg-[#12B76A]", "text-[#027A48]", "bg-[#ECFDF3]",
    "border-[#0047AB]", "bg-blue-500", "text-blue-700",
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
        // Success palette (used in transactionCategoryStyles)
        "success-25": "#F6FEF9",
        "success-100": "#D1FADF",
        "success-600": "#039855",
        "success-700": "#027A48",
        "success-900": "#054F31",
        // Pink palette (used in transactionCategoryStyles)
        "pink-25": "#FFF5F7",
        "pink-100": "#FFE4E8",
        "pink-500": "#F63D68",
        "pink-600": "#E31B54",
        "pink-700": "#C01048",
        "pink-900": "#89123E",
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
