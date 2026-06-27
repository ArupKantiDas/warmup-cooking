import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2",
        terracotta: "#C45C3E",
        sage: "#6B8F71",
        walnut: "#3D2C29",
        wheat: "#E8DFD0",
      },
    },
  },
  plugins: [],
};

export default config;
