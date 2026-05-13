import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { notFound } from "next/navigation";
import {
  FileText,
  Zap,
  Users,
  BarChart3,
  Clock,
  CheckCircle2,
  Lock,
  ArrowRight
} from "lucide-react";

const featureData: Record<string, any> = {
  "e-signature": {
    title: "E-signature",
    eyebrow: "Sign",
    description: "Legally binding signatures that hold up in court, backed by a robust cryptographic audit trail.",
    icon: FileText,
    benefits: [
      "eIDAS, ESIGN, and UETA compliant",
      "AES-256 encryption at rest and in transit",
      "Multi-recipient routing and signing orders",
      "Mobile-responsive signing experience"
    ],
    outcome: "Close deals in minutes, not days, with a friction-less signing experience for your clients."
  },
  "templates": {
    title: "Templates",
    eyebrow: "Speed",
    description: "Convert your most used documents into reusable templates with smart fields and logic.",
    icon: Zap,
    benefits: [
      "Drag-and-drop field placement",
      "Dynamic data merging from CRM",
      "Template versioning and history",
      "Role-based placeholder recipients"
    ],
    outcome: "Reduce document prep time by 90% and ensure consistency across every contract you send."
  },
  "crm": {
    title: "Lightweight CRM",
    eyebrow: "Relationship",
    description: "Stop looking through folders. See exactly where every relationship stands in a single view.",
    icon: Users,
    benefits: [
      "Automatic document-to-contact linking",
      "Customizable deal stages and pipelines",
      "Interaction history and activity logs",
      "Lead and contact management"
    ],
    outcome: "Maintain a clear picture of your sales pipeline and client health without the overhead of a complex CRM."
  },
  "audit-trail": {
    title: "Audit Trail",
    eyebrow: "Proof",
    description: "Every action is logged and cryptographically sealed, providing an indisputable record of the signing process.",
    icon: BarChart3,
    benefits: [
      "Detailed event logging (viewed, signed, IP addresses)",
      "Cryptographic receipts for every signature",
      "Partitioned logs for strict data isolation",
      "Tamper-evident document sealing"
    ],
    outcome: "Eliminate legal risk with bank-grade proof of intent and identity for every signature."
  },
  "automations": {
    title: "Automations",
    eyebrow: "Efficiency",
    description: "Put the manual work on autopilot. DocuCRM handles the reminders so you can focus on the work.",
    icon: Clock,
    benefits: [
      "Scheduled sends and expirations",
      "Smart follow-up sequences",
      "Webhook and API integrations",
      "Automatic deal stage updates on signature"
    ],
    outcome: "Never miss a renewal or follow-up again. Save hours of manual chasing every week."
  }
};

export function generateStaticParams() {
  return [
    { slug: "e-signature" },
    { slug: "templates" },
    { slug: "crm" },
    { slug: "audit-trail" },
    { slug: "automations" }
  ];
}

export default async function FeatureDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feature = featureData[slug];

  if (!feature) {
    notFound();
  }

  const Icon = feature.icon;

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <section className="pt-20 pb-32 bg-paper-50 relative overflow-hidden">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <Badge variant="brand" className="mb-6 uppercase">{feature.eyebrow}</Badge>
                <h1 className="display-l mb-6">{feature.title}</h1>
                <p className="body-lg text-paper-500 mb-10 max-w-xl">
                  {feature.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg">Try {feature.title}</Button>
                  <Button variant="secondary" size="lg">Book a demo</Button>
                </div>
              </div>
              <div className="relative">
                <Card className="aspect-video bg-surface shadow-e3 border-2 border-paper-100 flex items-center justify-center p-12">
                   <Icon size={120} className="text-brand/20" />
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-paper-0/80 backdrop-blur-sm p-6 rounded-lg border border-paper-200 shadow-sm">
                         <div className="flex items-center gap-3 mb-4">
                            <CheckCircle2 className="text-success" size={24} />
                            <div className="h-4 w-32 bg-paper-200 rounded" />
                         </div>
                         <div className="h-2 w-48 bg-paper-100 rounded mb-2" />
                         <div className="h-2 w-40 bg-paper-100 rounded" />
                      </div>
                   </div>
                </Card>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/3 h-full ink-wash -z-0 opacity-20" />
        </section>

        <section className="section-padding">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-20 items-start">
                 <div>
                    <h2 className="h2 mb-12">What you can do</h2>
                    <ul className="space-y-8">
                       {feature.benefits.map((benefit: string, i: number) => (
                          <li key={i} className="flex gap-4">
                             <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-ink-50 flex items-center justify-center">
                                <ArrowRight size={14} className="text-brand" />
                             </div>
                             <span className="body text-paper-700 font-medium">{benefit}</span>
                          </li>
                       ))}
                    </ul>
                 </div>
                 <div className="bg-paper-100 p-12 rounded-2xl border border-paper-200">
                    <span className="eyebrow block mb-4">The Payoff</span>
                    <p className="display-l text-3xl mb-8 leading-tight">
                       {feature.outcome}
                    </p>
                    <div className="flex items-center gap-3 text-paper-500 font-medium">
                       <Lock size={18} />
                       <span>GDPR Compliant & Secure</span>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        <section className="section-padding bg-paper-900 text-paper-50">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
              <h2 className="h2 mb-6">Ready to upgrade your workflow?</h2>
              <p className="body-lg text-paper-400 mb-10 max-w-2xl mx-auto">
                 Join the waitlist for DocuCRM and be the first to experience a document platform built for operators.
              </p>
              <div className="flex justify-center gap-4">
                 <Button size="lg" className="bg-brand hover:bg-brand/90 border-none">Get early access</Button>
              </div>
           </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
