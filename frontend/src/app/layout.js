import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TrueCountrySize",
  description:
    "Compare the real size of countries and regions with maps, and compare geography, economy, population, GDP, and more.",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "TrueCountrySize",
    description:
      "Compare the real size of countries and regions with maps, geography, economy, population, GDP, and more.",
    url: "https://truecountrysize.ca",
    siteName: "TrueCountrySize",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
