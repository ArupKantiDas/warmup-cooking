import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "DayPlate — Your Day-Based Cooking To-Do",
  description:
    "Generate a personal breakfast, lunch, and dinner plan with grocery list, substitutions, and budget check.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
