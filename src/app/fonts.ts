import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-inter",
});

export const fontVariables = inter.variable;
