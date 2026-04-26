import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, ReceiptText, LineChart, Wallet } from "lucide-react";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DataFinance",
  description: "Premium SaaS Finance Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="flex h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
        <aside className="w-64 bg-white border-r border-slate-200/60 p-6 flex flex-col shrink-0 shadow-sm z-10">
          <div className="flex items-center gap-3 mb-10 px-2 mt-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              DataFinance
            </h1>
          </div>
          
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2 mt-4">
            Menú Principal
          </div>
          <nav className="flex flex-col gap-1.5">
            <Link 
              href="/" 
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/70 transition-all duration-200 ease-in-out group font-semibold text-sm"
            >
              <LayoutDashboard className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              Dashboard
            </Link>
            <Link 
              href="/transacciones" 
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-indigo-50/70 transition-all duration-200 ease-in-out group font-semibold text-sm"
            >
              <ReceiptText className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              Transacciones
            </Link>
          </nav>
        </aside>
        
        <main className="flex-1 p-8 md:p-12 overflow-y-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
