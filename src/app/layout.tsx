import type { Metadata } from "next";
import { lora, inter, aileron } from "@/lib/fonts";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "imper[ai]tive — AI Transformation for Forward-Focused Companies",
  description:
    "imper[ai]tive helps companies manage AI transformation by building human capability and intelligent systems together. We train teams, align leadership, and structure organizations for the future.",
  icons: {
    icon: "/icons/favicon-source.png",
  },
  openGraph: {
    title: "imper[ai]tive — AI Transformation for Forward-Focused Companies",
    description:
      "We help companies manage AI transformation by building the human capability and operational structure to make it last.",
    images: ["/icons/favicon-source.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${inter.variable} ${aileron.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
