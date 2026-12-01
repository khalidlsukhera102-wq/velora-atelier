import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import Navbar from "@/components/layout/Navbar";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/drawers/CartDrawer";
import WishlistDrawer from "@/components/drawers/WishlistDrawer";
import SearchModal from "@/components/modals/SearchModal";
import QuickViewModal from "@/components/modals/QuickViewModal";
import Toast from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "VÉLORA Atelier | Contemporary Mediterranean Luxury & Architectural Furniture",
  description: "Curated organic luxury furniture, architectural monoliths, and tactile artisanal objects crafted in Europe for timeless residential living.",
  keywords: [
    "Luxury Furniture",
    "Scandinavian Furniture",
    "Travertine Table",
    "Boucle Modular Sofa",
    "Architectural Interior Design",
    "Minimalist Home Decor",
    "Artisan European Living"
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#070A12] text-[#FAF9F6] antialiased selection:bg-[#C2A878] selection:text-[#070A12] min-h-screen flex flex-col font-sans">
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <QuickViewModal />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
