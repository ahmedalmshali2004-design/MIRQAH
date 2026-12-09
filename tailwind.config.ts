import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { brand: { 50:"#eff7ff",100:"#dceeff",500:"#2784d8",600:"#1769b0",700:"#12558f",900:"#102e4b" } } } },
  plugins: []
};
export default config;
