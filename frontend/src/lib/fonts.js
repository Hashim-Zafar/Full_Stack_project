import { Playfair_Display, Poppins } from "next/font/google";

/** Body font. */
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

/** Display font for headings, names and prices (`.display`). */
export const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const fontVariables = [poppins.variable, playfair.variable].join(" ");
