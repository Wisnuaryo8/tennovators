import type { Metadata } from "next";
import { Inter, Poppins, Rubik } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins-raw",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Stand-in for SF Pro, which cannot be served on the web. Apple devices still get SF Pro first.
const inter = Inter({
  variable: "--font-inter-raw",
  subsets: ["latin"],
});

const rubik = Rubik({
  variable: "--font-rubik-raw",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "UT ACE · Carbon Management",
    template: "%s · UT ACE",
  },
  description:
    "Front-end build of UT ACE, a carbon management dashboard for heavy equipment operators, designed during an internship at United Tractors.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${rubik.variable}`}>
      <body>{children}</body>
    </html>
  );
}
