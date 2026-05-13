import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Shield, Lock, FileCheck } from "lucide-react";
import { Card } from "@/components/ui/Card";

export default function SecurityPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-20">
            <span className="eyebrow">Security &amp; Compliance</span>
            <h1 className="h1 mt-4 mb-6">Built for the most sensitive documents.</h1>
            <p className="body-lg text-paper-500">
              We understand that trust is the foundation of our product. DocuCRM is engineered with a security-first architecture to ensure your data and signatures are legally binding and protected.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
             <Card className="p-8">
                <Shield className="text-brand mb-6" size={32} />
                <h3 className="h3 mb-4">Encryption at Rest</h3>
                <p className="text-paper-500">All document data is encrypted using AES-256 at rest. Keys are managed through a hardware security module (HSM).</p>
             </Card>
             <Card className="p-8">
                <Lock className="text-brand mb-6" size={32} />
                <h3 className="h3 mb-4">Encryption in Transit</h3>
                <p className="text-paper-500">Data moving between your browser and our servers is protected using TLS 1.3, ensuring no eavesdropping.</p>
             </Card>
             <Card className="p-8">
                <FileCheck className="text-brand mb-6" size={32} />
                <h3 className="h3 mb-4">Audit Trail</h3>
                <p className="text-paper-500">Every action taken on a document is logged with a timestamp, IP address, and cryptographic fingerprint.</p>
             </Card>
          </div>

          <div className="bg-surface border border-border rounded-xl p-8 md:p-16 mb-32">
             <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                   <h2 className="h2 mb-6">GDPR Crypto-shredding</h2>
                   <p className="body text-paper-500 mb-6">
                      The biggest challenge with e-signatures is the Right to Erasure. If you delete a customer&apos;s data, you often break the signature proof.
                   </p>
                   <p className="body text-paper-500">
                      DocuCRM uses <strong>Crypto-shredding</strong>. We store personal identifiers with a unique key. When you request erasure, we destroy the key. The document remains mathematically valid as a proof of contract, but the personal data is gone forever.
                   </p>
                </div>
                <div className="bg-paper-50 rounded-lg p-8 font-mono text-xs text-paper-500 border border-paper-200">
                   <div className="mb-4 text-brand">{"// Cryptographic Proof Segment"}</div>
                   <div className="space-y-2">
                      <div>{"{"}</div>
                      <div className="pl-4">&quot;doc_hash&quot;: &quot;8f3e...2a1b&quot;,</div>
                      <div className="pl-4">&quot;timestamp&quot;: &quot;2024-05-20T14:30:00Z&quot;,</div>
                      <div className="pl-4 text-paper-900">&quot;signer_identity&quot;: [REDACTED_BY_SHREDDING],</div>
                      <div className="pl-4">&quot;signature_valid&quot;: true</div>
                      <div>{"}"}</div>
                   </div>
                </div>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
             <div>
                <h3 className="h3 mb-6">Data Residency</h3>
                <p className="text-paper-500">
                   By default, all data is stored in AWS Frankfurt (eu-central-1) to ensure compliance with European data privacy laws. Enterprise customers can request regional pinning.
                </p>
             </div>
             <div>
                <h3 className="h3 mb-6">Responsible Disclosure</h3>
                <p className="text-paper-500">
                   Found a security bug? We appreciate your help. Please send reports to <code className="text-brand">security@docucrm.com</code>. We promise a human response within 24 hours.
                </p>
             </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
