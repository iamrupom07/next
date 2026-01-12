// app/layout.jsx
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata = {
  title: "Majumder Group of Industries | Building Tomorrow's Growth",
  description:
    "A leading agro-based food processing conglomerate in Bangladesh.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-body antialiased bg-neutral-offWhite text-neutral-charcoal">
        <Header />
        <main className="min-h-screen ">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
