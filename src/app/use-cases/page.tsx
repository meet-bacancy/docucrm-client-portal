import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const useCases = [
  { slug: "sales", title: "Sales Operations", desc: "Close deals and track renewals in one pipeline." },
  { slug: "hr", title: "Human Resources", desc: "Streamline offer letters and employee onboarding." },
  { slug: "legal", title: "Legal Ops", desc: "Manage MSAs and NDAs with full audit trails." },
  { slug: "agency", title: "Agencies", desc: "Manage client contracts and project sign-offs." },
];

export default function UseCasesPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h1 className="h1 mb-6">Built for how you work.</h1>
            <p className="body-lg text-paper-500">
              DocuCRM adapts to your team&apos;s specific workflows, replacing fragmented tools with a single source of truth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((uc) => (
              <Link key={uc.slug} href={`/use-cases/${uc.slug}`}>
                <Card hoverable className="p-8 h-full flex flex-col justify-between group">
                  <div>
                    <h3 className="h2 mb-4">{uc.title}</h3>
                    <p className="text-paper-500 body mb-8">{uc.desc}</p>
                  </div>
                  <div className="flex items-center gap-2 text-brand font-medium">
                    View use case <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
