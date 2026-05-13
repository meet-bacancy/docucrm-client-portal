import Link from "next/link";
import { FileText } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="w-8 h-8 bg-brand rounded-md flex items-center justify-center text-paper-0 transition-transform group-hover:scale-105">
        <FileText size={20} />
      </div>
      <span className="font-bold text-xl tracking-tight text-paper-900 dark:text-paper-50">DocuCRM</span>
    </Link>
  );
}
