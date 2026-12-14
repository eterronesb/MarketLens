import type { Metadata } from "next";
import { AuthProvider } from "@/context/AuthContext";
import Header from "@/components/layout/Header";
import "./globals.css";
import { ProductProvider } from "@/context/ProductContext";

export const metadata: Metadata = {
  title: "MarketLens",
  description: "Aplicación web de gestión de productos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <ProductProvider>
            <Header />
            {children}
          </ProductProvider>
        </AuthProvider>
      </body>
    </html>
  );
}