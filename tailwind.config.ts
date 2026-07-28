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
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // Custom banking palette - retained for backward compatibility
        "blue-25": "hsl(var(--blue-25))",
        "blue-100": "hsl(var(--blue-100))",
        "blue-500": "hsl(var(--blue-500))",
        "blue-600": "hsl(var(--blue-600))",
        "blue-700": "hsl(var(--blue-700))",
        "gray-25": "hsl(var(--gray-25))", // Moved to CSS var
        "gray-200": "hsl(var(--gray-200))", // Moved to CSS var
        "gray-300": "hsl(var(--gray-300))", // Moved to CSS var
        "gray-500": "hsl(var(--gray-500))", // Moved to CSS var
        "gray-600": "hsl(var(--gray-600))", // Moved to CSS var
        "gray-700": "hsl(var(--gray-700))", // Moved to CSS var
        "gray-900": "hsl(var(--gray-900))", // Moved to CSS var
        "black-1": "hsl(var(--black-1))",
        "black-2": "hsl(var(--black-2))",
        "sky-1": "hsl(var(--sky-1))",
        "green-1": "hsl(var(--green-1))",
        "green-2": "hsl(var(--green-2))",
        "red-0": "hsl(var(--red-0))",
        "red-25": "hsl(var(--red-25))",
        bankGradient: "hsl(var(--bankGradient))",
        "blue-25/20": "rgba(239,248,255,0.20)",
        // Success palette (used in transactionCategoryStyles)
        "success-25": "hsl(var(--success-25))",
        "success-100": "hsl(var(--success-100))",
        "success-600": "hsl(var(--success-600))",
        "success-700": "hsl(var(--success-700))",
        "success-900": "hsl(var(--success-900))",
        // Pink palette (used in transactionCategoryStyles)
        "pink-25": "hsl(var(--pink-25))",
        "pink-100": "hsl(var(--pink-100))",
        "pink-500": "hsl(var(--pink-500))",
        "pink-600": "hsl(var(--pink-600))",
        "pink-700": "hsl(var(--pink-700))",
        "pink-900": "hsl(var(--pink-900))",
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
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
