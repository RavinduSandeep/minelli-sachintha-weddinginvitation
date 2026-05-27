import "./globals.css";
import { Cormorant_Garamond, Inter, Great_Vibes } from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata = {
  title: "Minelli & Sachintha — We Are Getting Married",
  description:
    "Join Minelli and Sachintha as they joyfully join their hearts and lives together in marriage on Thursday, 16 July 2026 at Summerfields Reception Hall, Kottawa.",
  openGraph: {
    title: "Minelli & Sachintha — Wedding Invitation",
    description:
      "Thursday, 16 July 2026 · Summerfields Reception Hall, Kottawa",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#13386b",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${greatVibes.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
