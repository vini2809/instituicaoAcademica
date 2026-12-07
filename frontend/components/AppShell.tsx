"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";
import Header from "./Header";
import Navbar from "./Navbar";


export default function AppShell({ children }: any) {
  const pathname = usePathname();
  const paginasPublicas = ["/auth/login", "/auth/register"];

  if (paginasPublicas.includes(pathname)) {
    return children;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f7f8]">
      <Header />
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </div>
  );
}
