import { colors, heroui } from '@heroui/theme';
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/components/(toast|popover|spinner).js"
  ],
  theme: {
    extend: {

    },
  },
  plugins: [heroui()],
};

export default config;
