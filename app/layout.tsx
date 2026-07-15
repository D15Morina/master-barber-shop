import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Master Barber Shop",
  description: "Rezervime moderne, shërbime premium dhe produkte profesionale për kujdesin e meshkujve."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sq">
      <body>{children}</body>
    </html>
  );
}
