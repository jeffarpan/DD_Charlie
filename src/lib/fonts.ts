import { DM_Serif_Display, Mr_Dafoe, Outfit } from "next/font/google";

export const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

export const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const mrDafoe = Mr_Dafoe({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mr-dafoe",
  display: "swap",
});
