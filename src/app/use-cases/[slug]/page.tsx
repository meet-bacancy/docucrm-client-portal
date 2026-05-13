import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";

interface UseCaseData {
  title: string;
  pain: string;
  workflow: string;
}

const useCaseData: Record<string, UseCaseData> = {
  sales: {
    title: "Sales Operations",
    pain: "Contracts lost in email threads and CRM data that's always out of date.",
    workflow: "Upload MSA → Link to Lead → Auto-update Deal Stage on Sign.",
  },
  hr: {
    title: "Human Resources",
    pain: "Slow onboarding and manual tracking of offer letter status.",
    workflow: "Template Offer → Send to Candidate → Auto-archive in Employee Record.",
  },
  legal: {
    title: "Legal Ops",
    pain: "Difficulty proving document integrity and managing multiple versions.",
    workflow: "Upload NDA → Secure Multi-party Routing → Cryptographic Proof.",
  },
  agency: {
    title: "Agencies",
    pain: "Scope creep due to unsigned change orders and project delays.",
    workflow: "Draft SOW → Client Sign-off → Integrated Project Timeline.",
  }
};

export default async function UseCaseSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = useCaseData[slug];

  if (!data) notFound();

  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <span className="eyebrow">Use Case</span>
            <h1 className="display-l mt-4 mb-8">{data.title}</h1>
            <div className="p-6 bg-brand/5 border-l-4 border-brand rounded-r-lg">
               <p className="body-lg font-medium italic">&quot;{data.pain}&quot;</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
             <div className="space-y-12">
                <div>
                   <h2 className="h2 mb-6">The Workflow</h2>
                   <p className="text-paper-500 mb-8">{data.workflow}</p>
                   <div className="space-y-4">
                      {[1,2,3].map(i => (
                         <div key={i} className="flex gap-4 items-center p-4 bg-surface border border-border rounded-lg">
                            <CheckCircle2 className="text-success" />
                            <div className="h-4 bg-paper-100 rounded w-1/2" />
                         </div>
                      ))}
                   </div>
                </div>
                <Button size="lg">Start using this workflow</Button>
             </div>
             <div className="aspect-square bg-paper-100 rounded-2xl border border-border flex items-center justify-center p-12">
                <div className="w-full h-full border-4 border-paper-0 shadow-e3 rounded-xl bg-surface" />
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function generateStaticParams() {
  return [
    { slug: "sales" },
    { slug: "hr" },
    { slug: "legal" },
    { slug: "agency" },
  ];
}
