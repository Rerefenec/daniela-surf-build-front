import type { Metadata } from "next";
import "./globals.css";
import { Original_Surfer } from "next/font/google";

const originalSurfer = Original_Surfer({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Waveo",
  description: "Préparez votre session de surf parfaite",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${originalSurfer.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

