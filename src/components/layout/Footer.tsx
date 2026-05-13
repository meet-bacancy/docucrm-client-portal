import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-paper-100 dark:bg-paper-900 py-16 border-t border-border">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
        <div className="col-span-2">
          <Logo />
          <p className="mt-6 text-paper-500 max-w-xs">
            The document signing platform for teams that care about relationships.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-paper-500">
            <li><Link href="/features" className="hover:text-brand">Features</Link></li>
            <li><Link href="/security" className="hover:text-brand">Security</Link></li>
            <li><Link href="/templates" className="hover:text-brand">Templates</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-paper-500">
            <li><Link href="/about" className="hover:text-brand">About</Link></li>
            <li><Link href="/blog" className="hover:text-brand">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-6">Legal</h4>
          <ul className="space-y-4 text-sm text-paper-500">
            <li><Link href="/privacy" className="hover:text-brand">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-brand">Terms</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 mt-16 pt-8 border-t border-paper-200 dark:border-paper-800 flex flex-col md:flex-row justify-between gap-4 text-sm text-paper-400">
        <p>© {new Date().getFullYear()} DocuCRM. All rights reserved.</p>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success" />
              <span>All systems operational</span>
           </div>
        </div>
      </div>
    </footer>
  );
}
