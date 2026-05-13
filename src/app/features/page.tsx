import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import {
  FileText,
  Zap,
  Users,
  BarChart3,
  Clock,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

const features = [
  {
    id: "e-signature",
    title: "E-signature",
    description: "Legally binding signatures with a full cryptographic audit trail and AES-256 encryption.",
    icon: FileText,
    href: "/features/e-signature"
  },
  {
    id: "templates",
    title: "Templates",
    description: "Reusable templates with drag-and-drop fields. Send recurring contracts in seconds.",
    icon: Zap,
    href: "/features/templates"
  },
  {
    id: "crm",
    title: "Lightweight CRM",
    description: "Built-in contact management and deal tracking. See every interaction in one timeline.",
    icon: Users,
    href: "/features/crm"
  },
  {
    id: "audit-trail",
    title: "Audit Trail",
    description: "Deep cryptographic proof for every signature. Partitioned logs for multi-tenant security.",
    icon: BarChart3,
    href: "/features/audit-trail"
  },
  {
    id: "automations",
    title: "Automations",
    description: "Scheduled sends, automated reminders, and expiration alerts. Put your follow-ups on autopilot.",
    icon: Clock,
    href: "/features/automations"
  },
  {
    id: "security",
    title: "GDPR & Security",
    description: "GDPR-safe crypto-shredding. Erase personal data without breaking the signature proof.",
    icon: ShieldCheck,
    href: "/security"
  }
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <section className="pt-20 pb-16 bg-paper-50 border-b border-border">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <Badge variant="brand" className="mb-4">Platform</Badge>
            <h1 className="h1 mb-6">Powerful features for busy operators.</h1>
            <p className="body-lg text-paper-500 max-w-2xl">
              Everything you need to manage the lifecycle of a contract, from first draft to final signature and long-term relationship tracking.
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.id} hoverable className="p-8 flex flex-col h-full">
                  <feature.icon className="text-brand mb-6" size={32} />
                  <h3 className="h3 mb-4">{feature.title}</h3>
                  <p className="text-paper-500 mb-8 flex-grow">{feature.description}</p>
                  <Link href={feature.href} className="inline-flex items-center text-brand font-medium hover:underline">
                    Learn more <ChevronRight size={16} className="ml-1" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-surface-2">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
            <h2 className="h2 mb-8">Ready to see it in action?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg">Get early access</Button>
              <Button variant="secondary" size="lg">Book a demo</Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
