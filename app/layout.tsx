import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "e-PFile Lite",
  description: "Sample UI Mockup",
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
        {/* Top Header */}
        <div className="bg-blue-600 text-white p-4 text-xl font-bold shadow">
          e-PFile Lite
        </div>

        <div className="flex min-h-screen">
          {/* Left Sidebar */}
          <div className="w-64 bg-gray-900 text-gray-100 p-4">
            <p className="font-semibold mb-6 text-lg">Menu</p>
            <ul className="space-y-3">
              <li className="cursor-pointer hover:text-blue-400">
                Dashboard
              </li>
              <li className="cursor-pointer hover:text-blue-400">
                Posts
              </li>
              <li className="cursor-pointer hover:text-blue-400">
                Settings
              </li>
            </ul>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 bg-white p-8 shadow-inner text-gray-900">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
