import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Blog Hub",
  description: "Modern blog dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-gray-100 text-gray-900`}
      >
        {/* Top Navbar */}
        <div className="h-16 bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-between px-6 shadow-lg">
          <div className="text-xl font-bold text-white tracking-wide">
            Blog Hub
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-white/90">Rahul</span>
            <div className="w-9 h-9 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold shadow">
              R
            </div>
          </div>
        </div>

        <div className="flex min-h-[calc(100vh-64px)]">
          {/* Sidebar */}
          <aside className="w-64 bg-gray-900 text-white p-6">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-6">
              Navigation
            </p>

            <nav className="space-y-2">
              <Link
                href="/"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
              >
                🏠 Home
              </Link>

              <Link
                href="/dashboard"
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
              >
                📊 Dashboard
              </Link>
            </nav>

            <div className="mt-10 border-t border-gray-700 pt-6 text-sm text-gray-400">
              Blog Hub v1.0
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-10 bg-gray-100">
            <div className="bg-white rounded-xl shadow-md p-8 min-h-full text-gray-900">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
