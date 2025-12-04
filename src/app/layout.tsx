import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DressStyle from "@/components/DressStyleSection";
import Footer from "@/components/FooterSections"; 

export const metadata = {
  title: "Shop",
  description: "E-commerce"
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <HeroSection />
          {children}
          <DressStyle />
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
