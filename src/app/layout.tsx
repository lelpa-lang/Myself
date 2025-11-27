import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Laurence Elpa Portfolio",
  description: "Portfolio of Laurence Elpa - Web Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900 p-6">

       {/* ⭐ Page Content */}
        <main>{children}</main>

      </body>
    </html>
  );
}