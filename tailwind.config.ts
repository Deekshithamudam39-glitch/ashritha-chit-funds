import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { navy: "#132C46", paper: "#FAF8F2", teal: "#00695F", brass: "#B68C47", ink: "#202C38" }, fontFamily: { sans: ["Inter", "Arial", "sans-serif"], display: ["Georgia", "serif"] } } },
  plugins: []
};
export default config;