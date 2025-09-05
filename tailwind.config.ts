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
        secondary: "#5a2a64ff",
        darkBg: "#5156578a",
      },
      backgroundImage: {
        "gradient-cover":
          "linear-gradient(90.21deg, rgba(201, 201, 201, 0.5) -5.91%, rgba(255, 255, 255, 1) 111.58%)",
      },
    },
  },
  plugins: [],
};
export default config;
