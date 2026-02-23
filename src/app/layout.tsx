import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavbarX";
import Footer from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  display: 'swap', // Menghindari kedipan font (FOIT)
});

export const metadata: Metadata = {
  title: "DIVA PHONE | Premium Luxury Store",
  description: "Destinasi Gadget Eksklusif dengan Sentuhan Elegan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Tambahkan suppressHydrationWarning di tag html
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body 
        // Tambahkan suppressHydrationWarning di body untuk menghindari error akibat ekstensi browser
        className={`${jakarta.className} bg-dark text-pearl antialiased`}
        suppressHydrationWarning
      >
        <Navbar />
        
        {/* Menggunakan fragment atau main pembungkus untuk layouting yang lebih konsisten */}
        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}