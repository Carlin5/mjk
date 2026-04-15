import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MJK Associated Consultants Ltd | Construction & Cleaning Services Uganda",
  description: "Professional construction and cleaning services in Uganda. Building excellence, delivering quality. MJK Associated Consultants Ltd is your trusted partner for all construction and cleaning needs.",
  keywords: "construction, cleaning services, Uganda, Kampala, building, architecture, consulting, MJK Associated Consultants",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
