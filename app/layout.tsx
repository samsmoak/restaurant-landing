import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Inter,
  Space_Grotesk,
} from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { LenisProvider } from "@/components/shared/LenisProvider";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Savorar — Zero Commission Online Ordering for Independent Restaurants",
  description:
    "Savorar gives independent restaurants a custom website, direct ordering system, and zero-commission sales — for $79/month. Stop paying 15–30% to delivery apps.",
  openGraph: {
    title: "Savorar — Zero Commission Online Ordering",
    description: "Stop paying commission. Start keeping your profit.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="bg-white text-[#0F172A] antialiased overflow-x-hidden">
        <LenisProvider>
          <ScrollProgress />
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#18181B",
                border: "1px solid #27272A",
                color: "#FAFAFA",
              },
            }}
          />
        </LenisProvider>
      </body>
    </html>
  );
}
