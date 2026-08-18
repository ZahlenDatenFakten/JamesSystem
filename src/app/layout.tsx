import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Система Государственных Органов РФ",
  description: "Официальный портал Правительства, Прокуратуры и ФСО",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased h-full`}>
      <body className="flex flex-col min-h-full bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="w-full bg-[#111b31] text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="flex-shrink-0 flex items-center">
                  <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2">
                    <span className="bg-red-600 w-3 h-3 rounded-full"></span>
                    <span className="bg-blue-600 w-3 h-3 rounded-full"></span>
                    <span className="bg-white w-3 h-3 rounded-full"></span>
                    ГОСПОРТАЛ РФ
                  </Link>
                </div>
                <div className="flex items-center gap-2">
                  <nav className="flex space-x-2 md:space-x-4 overflow-x-auto mr-2">
                    <Link
                      href="/portal"
                      className="px-3 py-2 rounded-md text-sm font-medium bg-red-800/40 hover:bg-red-800/80 transition-colors border border-red-500/30 whitespace-nowrap"
                    >
                      Гражданский портал
                    </Link>
                    <Link
                      href="/government"
                      className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#1e3685] transition-colors whitespace-nowrap"
                    >
                      Правительство
                    </Link>
                    <Link
                      href="/prosecutor"
                      className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#1e3685] transition-colors whitespace-nowrap"
                    >
                      Прокуратура
                    </Link>
                    <Link
                      href="/fso"
                      className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#324c7d] transition-colors whitespace-nowrap"
                    >
                      ФСО
                    </Link>
                  </nav>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </header>
          <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="w-full bg-[#111b31] text-slate-400 py-6 mt-auto">
            <div className="max-w-7xl mx-auto px-4 text-center text-sm">
              &copy; {new Date().getFullYear()} Государственная Система РФ. Все права защищены. <br/>
              Действует в соответствии с законодательством Российской Федерации.
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
