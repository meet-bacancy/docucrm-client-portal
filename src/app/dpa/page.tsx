import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function DPAPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow section-padding">
        <div className="mx-auto max-w-[800px] px-6">
          <h1 className="display-l mb-8">Data Processing Addendum (DPA)</h1>
          <div className="prose prose-paper max-w-none">
            <p className="body-lg text-paper-500 mb-8">Last updated: February 2026</p>

            <p className="body text-paper-700 mb-8 font-medium">
              This Data Processing Addendum ("DPA") forms part of the Terms of Service between DocuCRM and the Customer.
            </p>

            <h2 className="h3 mt-12 mb-4">1. Scope and Applicability</h2>
            <p className="body text-paper-700 mb-6">
              This DPA applies where and only to the extent that DocuCRM processes Personal Data on behalf of the Customer in the course of providing the Services and such Personal Data is subject to Data Protection Laws.
            </p>

            <h2 className="h3 mt-12 mb-4">2. Roles and Responsibilities</h2>
            <p className="body text-paper-700 mb-6">
              The parties acknowledge and agree that with regard to the Processing of Personal Data, Customer is the Controller and DocuCRM is the Processor.
            </p>

            <h2 className="h3 mt-12 mb-4">3. Security Measures</h2>
            <p className="body text-paper-700 mb-6">
              DocuCRM shall implement and maintain appropriate technical and organizational measures to protect Personal Data against unauthorized or unlawful processing and against accidental loss, destruction, damage, theft, alteration or disclosure.
            </p>

            <h2 className="h3 mt-12 mb-4">4. Sub-processing</h2>
            <p className="body text-paper-700 mb-6">
              Customer agrees that DocuCRM may engage sub-processors to process Personal Data on Customer's behalf. DocuCRM shall maintain an up-to-date list of sub-processors.
            </p>

            <h2 className="h3 mt-12 mb-4">5. Crypto-shredding & Retention</h2>
            <p className="body text-paper-700 mb-6">
              DocuCRM utilizes cryptographic erasure (crypto-shredding) to fulfill data deletion requests while maintaining the integrity of the document's legal audit trail as required by law.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
