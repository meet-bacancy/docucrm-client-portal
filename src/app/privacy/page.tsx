import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[800px] mx-auto px-6">
          <h1 className="h1 mb-12">Privacy Policy</h1>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-paper-500 mb-8">Last updated: May 20, 2024</p>

            <h2 className="h2 mb-4">1. Data We Collect</h2>
            <p className="mb-6">We collect only the minimum data required to provide e-signature and CRM services. This includes your name, email, and the document metadata necessary for the legal audit trail.</p>

            <h2 className="h2 mb-4">2. Cryptographic Shredding</h2>
            <p className="mb-6">As part of our commitment to GDPR, we offer crypto-shredding for personal data. When a &quot;Right to Erasure&quot; request is processed, we destroy the decryption keys for the associated identifying data, rendering it unreadable while preserving the document&apos;s mathematical integrity.</p>

            <h2 className="h2 mb-4">3. Data Residency</h2>
            <p className="mb-6">All data is processed and stored in Frankfurt, Germany (AWS) by default, unless otherwise specified in your service agreement.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
