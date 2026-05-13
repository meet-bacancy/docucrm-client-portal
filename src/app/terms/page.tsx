import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow section-padding">
        <div className="mx-auto max-w-[800px] px-6">
          <h1 className="display-l mb-8">Terms of Service</h1>
          <div className="prose prose-paper max-w-none">
            <p className="body-lg text-paper-500 mb-8">Last updated: February 2026</p>

            <h2 className="h3 mt-12 mb-4">1. Acceptance of Terms</h2>
            <p className="body text-paper-700 mb-6">
              By accessing or using the DocuCRM platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="h3 mt-12 mb-4">2. Description of Service</h2>
            <p className="body text-paper-700 mb-6">
              DocuCRM provides an integrated e-signature and CRM platform designed for small teams to manage document lifecycles and customer relationships.
            </p>

            <h2 className="h3 mt-12 mb-4">3. User Obligations</h2>
            <p className="body text-paper-700 mb-6">
              You are responsible for maintaining the confidentiality of your account and password. You agree to provide accurate, current, and complete information during the registration process.
            </p>

            <h2 className="h3 mt-12 mb-4">4. Intellectual Property</h2>
            <p className="body text-paper-700 mb-6">
              All content and materials available on DocuCRM, including but not limited to text, graphics, website name, code, images, and logos are the intellectual property of DocuCRM and are protected by applicable copyright and trademark law.
            </p>

            <h2 className="h3 mt-12 mb-4">5. Limitation of Liability</h2>
            <p className="body text-paper-700 mb-6">
              In no event shall DocuCRM be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.
            </p>

            <h2 className="h3 mt-12 mb-4">6. Governing Law</h2>
            <p className="body text-paper-700 mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which DocuCRM is incorporated, without regard to its conflict of law provisions.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
