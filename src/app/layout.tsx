import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ecobazar - Organic eCommerce Shop",
  description: "Fresh & Healthy Organic Food - Ecobazar Organic eCommerce Shop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans bg-white text-[#1A1A1A] antialiased selection:bg-[#00B207] selection:text-white">
        {children}
      </body>
    </html>
  );
}
