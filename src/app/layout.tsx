import { cn } from "@/lib/utils";
import "@/styles/globals.css";
import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import { Toaster } from "sonner";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700"]
});

const interTight = Inter({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["700"]
});

export const metadata: Metadata = {
  title: "Mundo Pet",
  description: "Aqui você pode ver todos os clientes e serviços agendados para hoje.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("antialiased", inter.variable, interTight.variable, "font-sans", geist.variable)}
    >
      <body>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
