import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});
 
export const metadata: Metadata = {
  title: "Converso",
  description: "Real-time AI Teaching Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${bricolage.variable} antialiased`}>
        <ClerkProvider appearance={{variables: {colorPrimary: '#fe5933'}}}>
          <Suspense
            fallback={
              <nav className="navbar" aria-hidden="true">
                <span className="h-11 w-[46px] rounded bg-gray-100" />
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-6">
                    <span className="h-5 w-12 rounded bg-gray-100" />
                    <span className="h-5 w-20 rounded bg-gray-100" />
                    <span className="h-5 w-20 rounded bg-gray-100" />
                  </div>
                  <span className="h-10 w-20 rounded-full bg-gray-100" />
                </div>
              </nav>
            }
          >
            <Navbar />
          </Suspense>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
