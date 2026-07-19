import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "IntruX — Intrusion Detection",
  description: "AI-powered home intrusion detection: incident history & evidence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0b0f19]/80 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
              <Link href="/incidents" className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-500/20 text-red-400 ring-1 ring-red-500/40">
                  {/* shield icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                  </svg>
                </span>
                <span className="text-lg font-semibold tracking-tight">
                  Intru<span className="text-red-400">X</span>
                </span>
              </Link>
              <nav className="text-sm text-gray-400">
                <Link
                  href="/incidents"
                  className="rounded-md px-3 py-1.5 transition hover:bg-white/5 hover:text-white"
                >
                  Incidents
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
            {children}
          </main>
          <footer className="border-t border-white/10 px-4 py-4 text-center text-xs text-gray-500">
            IntruX Operator Console · Demo build with mock data
          </footer>
        </div>
      </body>
    </html>
  );
}
