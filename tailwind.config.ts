import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: "#0B0B0F",
        purpleNeon: "#7F00FF",
        blueElectric: "#00E5FF",
        silver: "#C0C0C0",
        glass: "rgba(255, 255, 255, 0.03)",
      },
      backgroundImage: {
        'hero-gradient': "radial-gradient(circle at 50% 50%, #1A1A2E 0%, #0B0B0F 100%)",
        'neon-border': "linear-gradient(to right, #7F00FF, #00E5FF)",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;