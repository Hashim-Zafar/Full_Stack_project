import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { SHOP } from "@/config/shop";
import SmoothScroll from "@/components/layout/SmoothScroll";

export const metadata = {
  title: `${SHOP.name} - Beauty in every detail`,
  description: `Book manicures, pedicures, gel nails and nail art at ${SHOP.name}, ${SHOP.shortAddress}.`,
};

export const viewport = {
  colorScheme: "light",
  themeColor: "#fbf1eb",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
