export const metadata = {
  title: "Historical Empire Map | TrueCountrySize",
  description:
    "Explore and compare the true sizes of historical empires, kingdoms, states, and modern countries on an interactive map.",

  keywords: [
    "historical empire map",
    "empire size comparison",
    "historical borders",
    "ancient empires map",
    "British Empire map",
    "Roman Empire map",
    "Mongol Empire map",
    "true size of empires",
    "interactive historical map",
    "TrueCountrySize",
  ],

  alternates: {
    canonical: "/historical",
  },

  openGraph: {
    title: "Historical Empire Map | TrueCountrySize",
    description:
      "Search, move, and compare historical empires, kingdoms, states, and modern countries on an interactive true-size map.",
    url: "https://www.truecountrysize.ca/historical",
    siteName: "TrueCountrySize",
    type: "website",
    locale: "en_CA",
  },

  twitter: {
    card: "summary_large_image",
    title: "Historical Empire Map | TrueCountrySize",
    description:
      "Explore and compare historical empires and countries on an interactive true-size map.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function HistoricalLayout({ children }) {
  return children;
}
