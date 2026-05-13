"use client";

import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full h-[72px] bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-[1280px] mx-auto h-full px-6 flex items-center justify-between">
        <Logo />

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-paper-500">
          <Link href="/features" className="hover:text-paper-900 transition-colors">Features</Link>
          <Link href="/use-cases" className="hover:text-paper-900 transition-colors">Use Cases</Link>
          <Link href="/security" className="hover:text-paper-900 transition-colors">Security</Link>
          <Link href="/templates" className="hover:text-paper-900 transition-colors">Templates</Link>
          <Link href="/about" className="hover:text-paper-900 transition-colors">About</Link>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</Button>
          <Button size="sm">Get early access</Button>
        </div>
      </div>
    </nav>
  );
}
