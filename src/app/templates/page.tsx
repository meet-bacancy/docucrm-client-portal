import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { FileText, Search } from "lucide-react";

const templates = [
  { name: "Mutual NDA", cat: "Legal" },
  { name: "Master Services Agreement", cat: "Sales" },
  { name: "Employment Offer Letter", cat: "HR" },
  { name: "Independent Contractor Agreement", cat: "Legal" },
  { name: "Project Statement of Work", cat: "Agency" },
  { name: "Advisor Agreement", cat: "Founders" },
];

export default function TemplatesPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h1 className="h1 mb-4">Contract Library</h1>
              <p className="body-lg text-paper-500">
                Start with a professionally drafted template. Fully customizable for your specific needs.
              </p>
            </div>
            <div className="relative w-full md:w-96">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-paper-400" size={18} />
               <input
                  type="text"
                  placeholder="Search templates..."
                  className="w-full h-12 pl-10 pr-4 rounded-md border border-paper-300 bg-surface focus:outline-none focus:ring-2 focus:ring-brand/20"
               />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((t, i) => (
              <Card key={i} className="group cursor-pointer">
                <div className="mb-6 w-12 h-12 bg-paper-100 rounded-lg flex items-center justify-center text-paper-400 group-hover:text-brand transition-colors">
                  <FileText size={24} />
                </div>
                <Badge className="mb-3">{t.cat}</Badge>
                <h3 className="h3 mb-6">{t.name}</h3>
                <Button variant="secondary" className="w-full">Use this template</Button>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
