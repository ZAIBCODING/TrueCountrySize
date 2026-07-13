import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "True Country Size",
  description:
    "Compare the real size of countries and regions with maps, and compare geography, economy, population, GDP, and more.",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "TrueCountrySize",
    description:
      "Compare the real size of countries and regions with maps, geography, economy, population, GDP, and more.",
    url: "https://www.truecountrysize.ca",
    siteName: "TrueCountrySize",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Header />
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
