import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37",
        cream: "#F7F3EA",
        lotus: "#F6D6D6",
        temple: "#5F7A61",
        ink: "#2D2D2D",
        canvas: "#FFFDF8"
      }
    }
  },
  plugins: []
} satisfies Config;
