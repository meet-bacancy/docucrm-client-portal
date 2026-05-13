"use client";

import * as React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  CheckCircle2,
  ShieldCheck,
  Clock,
  Users,
  FileText,
  Lock,
  Database,
  Zap,
  BarChart3,
  Search,
  X,
  Briefcase,
  UserPlus,
  Scale,
  Building2,
  Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const segments = [
  {
    id: "sales",
    label: "Sales",
    icon: Briefcase,
    title: "Sales Ops",
    description: "Close deals without the back-and-forth. Track contract status directly in your deal pipeline.",
    benefits: ["Auto-link contracts to leads", "Automated follow-up on MSAs", "Deal stage synchronization"]
  },
  {
    id: "hr",
    label: "HR",
    icon: UserPlus,
    title: "HR Teams",
    description: "Streamline onboarding and offer letters. Keep candidate data secure and compliant.",
    benefits: ["Offer letter templates", "Secure PII handling", "Automated document expiry"]
  },
  {
    id: "legal",
    label: "Legal Ops",
    icon: Scale,
    title: "Legal Ops",
    description: "Centralize contract management with a rock-solid audit trail and partitioned logs.",
    benefits: ["Version control", "Cryptographic proof", "Permission-based access"]
  },
  {
    id: "agency",
    label: "Agencies",
    icon: Building2,
    title: "Agencies",
    description: "Manage multiple clients and SOWs without losing track of the relationship history.",
    benefits: ["Client-specific folders", "Recurring SOW templates", "Integrated client CRM"]
  },
  {
    id: "founders",
    label: "Founders",
    icon: Rocket,
    title: "Founders",
    description: "Move fast and stay organized. Handle NDAs, advisor agreements, and fundraising docs.",
    benefits: ["Fast document prep", "Founder-friendly UI", "Growth-ready CRM"]
  }
];

export default function Home() {
  const [activeSegment, setActiveSegment] = React.useState(segments[0]);

  return (
    <>
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 aurora-gradient -z-10" />
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="brand" className="mb-6">Early Access Now Open</Badge>
              <h1 className="display-xl mb-6 mx-auto max-w-4xl tracking-tight">
                Close deals faster with e-signatures and CRM in one place.
              </h1>
              <p className="body-lg text-paper-500 mb-10 mx-auto max-w-2xl">
                DocuCRM is built for small teams that need to track relationships &mdash; leads, renewals, and contracts &mdash; without the overhead of two tools.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto">Get early access</Button>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">Book a 15-min demo</Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{
                opacity: 1,
                y: [0, -4, 0],
              }}
              transition={{
                opacity: { duration: 0.7, delay: 0.2 },
                y: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              className="mt-16 relative"
            >
              <div className="screenshot-frame bg-surface-2 aspect-[16/10] overflow-hidden max-w-5xl mx-auto border-4 border-paper-0 shadow-e3 rotate-[-3deg] hover:rotate-0 transition-transform duration-500 group">
                 {/* Product Screenshot Placeholder */}
                 <div className="p-8 h-full flex flex-col bg-paper-50">
                    <div className="flex items-center gap-4 mb-8">
                       <div className="w-32 h-8 bg-paper-200 rounded-md" />
                       <div className="flex-grow h-8 bg-paper-100 rounded-md" />
                       <div className="w-8 h-8 bg-paper-200 rounded-full" />
                    </div>
                    <div className="grid grid-cols-4 gap-6 flex-grow">
                       <div className="col-span-1 space-y-4">
                          {[1,2,3,4,5].map(i => <div key={i} className="h-6 bg-paper-200/50 rounded" />)}
                       </div>
                       <div className="col-span-3 bg-paper-0 rounded-lg p-6 shadow-sm border border-paper-200">
                          <div className="flex justify-between mb-8">
                             <div className="space-y-2">
                                <div className="w-48 h-6 bg-paper-200 rounded" />
                                <div className="w-32 h-4 bg-paper-100 rounded" />
                             </div>
                             <div className="w-24 h-10 bg-brand rounded-md" />
                          </div>
                          <div className="space-y-6">
                             <div className="w-full h-40 bg-paper-50 rounded border-2 border-dashed border-paper-200 flex items-center justify-center text-paper-400">
                                <FileText size={48} className="opacity-20" />
                             </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="h-10 bg-paper-100 rounded" />
                                <div className="h-10 bg-paper-100 rounded" />
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trust Strip */}
        <section className="py-12 border-y border-border bg-paper-50 dark:bg-paper-900/50">
          <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
               <div className="flex items-center gap-2 font-semibold text-paper-900 dark:text-paper-50 text-xs tracking-wider">
                  <ShieldCheck className="text-brand" size={18} /> SOC2 COMPLIANT (IN-PROGRESS)
               </div>
               <div className="flex items-center gap-2 font-semibold text-paper-900 dark:text-paper-50 text-xs tracking-wider">
                  <Lock className="text-brand" size={18} /> GDPR SAFE
               </div>
               <div className="flex items-center gap-2 font-semibold text-paper-900 dark:text-paper-50 text-xs tracking-wider">
                  <CheckCircle2 className="text-brand" size={18} /> eIDAS COMPLIANT
               </div>
               <div className="flex items-center gap-2 font-semibold text-paper-900 dark:text-paper-50 text-xs tracking-wider">
                  <Database className="text-brand" size={18} /> AES-256 ENCRYPTION
               </div>
            </div>
          </div>
        </section>

        {/* Problem/Solution */}
        <section className="section-padding">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="text-center mb-16">
                 <span className="eyebrow">The old way</span>
                 <h2 className="mt-4">Stop juggling tools to get a signature.</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8 items-stretch">
                 <Card className="bg-paper-100/50 border-dashed border-2">
                    <h3 className="mb-6 flex items-center gap-2 text-paper-500">
                       <X className="text-danger" /> Without DocuCRM
                    </h3>
                    <ul className="space-y-4">
                       <li className="flex items-start gap-3 text-paper-500">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-paper-300 shrink-0" />
                          <span>Switching between DocuSign and your CRM to update deal stages.</span>
                       </li>
                       <li className="flex items-start gap-3 text-paper-500">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-paper-300 shrink-0" />
                          <span>Manually copying data from signed PDFs into your contact list.</span>
                       </li>
                       <li className="flex items-start gap-3 text-paper-500">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-paper-300 shrink-0" />
                          <span>Losing track of renewal dates buried in email threads.</span>
                       </li>
                       <li className="flex items-start gap-3 text-paper-500">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-paper-300 shrink-0" />
                          <span>Worrying about GDPR compliance when deleting old customer data.</span>
                       </li>
                    </ul>
                 </Card>
                 <Card className="border-brand/30 ring-1 ring-brand/10">
                    <h3 className="mb-6 flex items-center gap-2 text-brand">
                       <CheckCircle2 className="text-success" /> With DocuCRM
                    </h3>
                    <ul className="space-y-4">
                       <li className="flex items-start gap-3">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                          <span>Signed contracts automatically update deal stages and contact records.</span>
                       </li>
                       <li className="flex items-start gap-3">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                          <span>All relationship history, notes, and documents in a single timeline.</span>
                       </li>
                       <li className="flex items-start gap-3">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                          <span>Automated reminders for expirations, renewals, and follow-ups.</span>
                       </li>
                       <li className="flex items-start gap-3">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                          <span>GDPR-safe crypto-shredding: erase personal data, keep the proof.</span>
                       </li>
                    </ul>
                 </Card>
              </div>
           </div>
        </section>

        {/* Feature Grid */}
        <section className="section-padding bg-surface-2/50">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="mb-16">
                 <span className="eyebrow">Features</span>
                 <h2 className="mt-4">Everything you need, nothing you don&apos;t.</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[
                    { icon: FileText, title: "E-signature", desc: "Legally binding signatures with a full cryptographic audit trail." },
                    { icon: Zap, title: "Templates", desc: "Reusable templates with drag-and-drop fields for faster sending." },
                    { icon: Users, title: "Lightweight CRM", desc: "Track leads, clients, and deal stages without the complexity." },
                    { icon: BarChart3, title: "Audit Logs", desc: "Partitioned logs that prove exactly who signed what and when." },
                    { icon: Clock, title: "Automations", desc: "Scheduled sends, follow-up reminders, and expiration alerts." },
                    { icon: Search, title: "GDPR Receipts", desc: "Cryptographic proof that survives even after personal data is erased." }
                 ].map((feat, i) => (
                    <Card key={i} hoverable className="p-8">
                       <feat.icon className="text-brand mb-6" size={32} />
                       <h3 className="h3 mb-3">{feat.title}</h3>
                       <p className="text-paper-500">{feat.desc}</p>
                    </Card>
                 ))}
              </div>
           </div>
        </section>

        {/* How it works */}
        <section className="section-padding">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="text-center mb-20">
                 <span className="eyebrow">The Workflow</span>
                 <h2 className="mt-4">From draft to signed in minutes.</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-12 relative">
                 {/* Step 1 */}
                 <div className="relative">
                    <div className="mb-8 aspect-video bg-paper-100 rounded-xl overflow-hidden border border-border flex items-center justify-center">
                       <div className="text-paper-400 font-mono text-sm uppercase">Upload UI Placeholder</div>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-8 h-8 rounded-full bg-brand text-paper-0 flex items-center justify-center font-bold">1</div>
                       <h3 className="h3">Upload &amp; Prep</h3>
                    </div>
                    <p className="text-paper-500 pl-12">Upload your PDF or use a saved template. Drag and drop signature fields where you need them.</p>
                 </div>
                 {/* Step 2 */}
                 <div className="relative">
                    <div className="mb-8 aspect-video bg-paper-100 rounded-xl overflow-hidden border border-border flex items-center justify-center">
                       <div className="text-paper-400 font-mono text-sm uppercase">Recipients UI Placeholder</div>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-8 h-8 rounded-full bg-brand text-paper-0 flex items-center justify-center font-bold">2</div>
                       <h3 className="h3">Add Recipients</h3>
                    </div>
                    <p className="text-paper-500 pl-12">Route to multiple signers in any order. Link them to existing CRM contacts or create new ones.</p>
                 </div>
                 {/* Step 3 */}
                 <div className="relative">
                    <div className="mb-8 aspect-video bg-paper-100 rounded-xl overflow-hidden border border-border flex items-center justify-center">
                       <div className="text-paper-400 font-mono text-sm uppercase">Tracking UI Placeholder</div>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                       <div className="w-8 h-8 rounded-full bg-brand text-paper-0 flex items-center justify-center font-bold">3</div>
                       <h3 className="h3">Send &amp; Track</h3>
                    </div>
                    <p className="text-paper-500 pl-12">Hit send and watch the status update in real-time. We handle the reminders and the final audit log.</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Built for segments (Tabs) */}
        <section className="section-padding bg-paper-100/50">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="text-center mb-16">
                 <span className="eyebrow">Who it&apos;s for</span>
                 <h2 className="mt-4">Tailored for senior operators.</h2>
              </div>
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                 {segments.map((segment) => (
                    <button
                       key={segment.id}
                       onClick={() => setActiveSegment(segment)}
                       className={cn(
                          "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                          activeSegment.id === segment.id
                            ? "bg-brand text-paper-0 shadow-sm"
                            : "bg-paper-0 text-paper-700 hover:bg-paper-100 border border-paper-200"
                       )}
                    >
                       <segment.icon size={16} />
                       {segment.label}
                    </button>
                 ))}
              </div>
              <AnimatePresence mode="wait">
                 <motion.div
                   key={activeSegment.id}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   transition={{ duration: 0.2 }}
                 >
                   <Card className="max-w-4xl mx-auto p-12">
                      <div className="grid md:grid-cols-2 gap-12 items-center">
                         <div>
                            <h3 className="display-l mb-6 text-3xl">{activeSegment.title}</h3>
                            <p className="body-lg text-paper-500 mb-8">
                               {activeSegment.description}
                            </p>
                            <ul className="space-y-4">
                               {activeSegment.benefits.map((benefit, i) => (
                                  <li key={i} className="flex items-center gap-3">
                                     <CheckCircle2 className="text-brand shrink-0" size={20} />
                                     <span>{benefit}</span>
                                  </li>
                               ))}
                            </ul>
                         </div>
                         <div className="bg-paper-50 aspect-square rounded-xl border border-paper-200 flex items-center justify-center p-8 relative overflow-hidden">
                            <div className="w-full space-y-4 relative z-10">
                               <div className="h-4 bg-paper-200 rounded w-3/4" />
                               <div className="h-4 bg-paper-100 rounded w-full" />
                               <div className="h-24 bg-paper-0 rounded border border-paper-200 p-4 shadow-sm">
                                  <div className="h-2 bg-paper-100 rounded w-1/2 mb-4" />
                                  <div className="flex gap-2">
                                     <div className="h-8 bg-brand/10 rounded-md flex-grow" />
                                     <div className="h-8 bg-brand rounded-md w-12" />
                                  </div>
                               </div>
                               <div className="h-4 bg-paper-100 rounded w-5/6" />
                            </div>
                            <activeSegment.icon className="absolute -bottom-8 -right-8 text-brand/5 w-48 h-48 -rotate-12" />
                         </div>
                      </div>
                   </Card>
                 </motion.div>
              </AnimatePresence>
           </div>
        </section>

        {/* Comparison Table */}
        <section className="section-padding">
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8">
              <div className="text-center mb-16">
                 <span className="eyebrow">Comparison</span>
                 <h2 className="mt-4">Why DocuCRM?</h2>
              </div>
              <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="border-b border-border">
                          <th className="py-6 font-semibold">Feature</th>
                          <th className="py-6 font-semibold text-brand">DocuCRM</th>
                          <th className="py-6 font-semibold text-paper-400">DocuSign</th>
                          <th className="py-6 font-semibold text-paper-400">Legacy CRM</th>
                       </tr>
                    </thead>
                    <tbody className="text-paper-700">
                       {[
                          { f: "E-signature", d: true, s: true, c: false },
                          { f: "Built-in CRM", d: true, s: false, c: true },
                          { f: "GDPR Crypto-shredding", d: true, s: false, c: false },
                          { f: "Audit Trail", d: true, s: true, c: "Varies" },
                          { f: "Simple for small teams", d: true, s: "Too complex", c: "Too bloated" }
                       ].map((row, i) => (
                          <tr key={i} className="border-b border-border/50">
                             <td className="py-6 font-medium">{row.f}</td>
                             <td className="py-6 text-brand">
                                {row.d === true ? <CheckCircle2 size={20} /> : row.d}
                             </td>
                             <td className="py-6 text-paper-400">
                                {row.s === true ? <CheckCircle2 size={20} /> : row.s === false ? "—" : row.s}
                             </td>
                             <td className="py-6 text-paper-400">
                                {row.c === true ? <CheckCircle2 size={20} /> : row.c === false ? "—" : row.c}
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-paper-50">
           <div className="mx-auto max-w-[800px] px-6">
              <div className="text-center mb-16">
                 <span className="eyebrow">FAQ</span>
                 <h2 className="mt-4">Common questions.</h2>
              </div>
              <div className="space-y-6">
                 {[
                    { q: "Is DocuCRM legally binding?", a: "Yes. Our signatures comply with eIDAS, ESIGN, and UETA regulations. Every document comes with a comprehensive audit trail and cryptographic receipt." },
                    { q: "How does the CRM integration work?", a: "Unlike other tools where CRM is an afterthought, DocuCRM is built on a relationship database. Every document you send is linked to a contact and a deal stage by default." },
                    { q: "What is GDPR crypto-shredding?", a: "When you need to erase a customer&apos;s personal data, we use a unique cryptographic method that deletes the identifying keys while maintaining the mathematical proof that the document was signed." },
                    { q: "Can I import my existing contacts?", a: "Yes, you can import contacts via CSV or sync them from other tools through our API." }
                 ].map((faq, i) => (
                    <div key={i} className="border-b border-border pb-6">
                       <h4 className="h3 mb-3 text-lg font-semibold">{faq.q}</h4>
                       <p className="text-paper-500">{faq.a}</p>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 relative overflow-hidden">
           <div className="absolute inset-0 aurora-gradient opacity-10 -z-10" />
           <div className="mx-auto max-w-[1280px] px-6 lg:px-8 text-center">
              <h2 className="display-l mb-8">Ready to simplify your contracts?</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="w-full sm:w-auto">Get early access</Button>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto px-12">Book a demo</Button>
              </div>
              <p className="mt-8 text-sm text-paper-400">Join 100+ early adopters. No credit card required.</p>
           </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
