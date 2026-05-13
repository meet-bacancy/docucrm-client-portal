import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[800px] mx-auto px-6">
          <h1 className="display-l mb-12">Built by operators, for operators.</h1>

          <div className="prose prose-lg dark:prose-invert">
            <p className="body-lg mb-8">
              We started DocuCRM because we were tired of the &quot;signing gap.&quot; You&apos;d close a deal in your CRM, then jump to a separate e-signature tool, then manually sync the results back. It felt like work that shouldn&apos;t exist.
            </p>
            <p className="body-lg mb-12">
              Our mission is to make the transition from &quot;handshake&quot; to &quot;signed contract&quot; as seamless as possible, while providing the cryptographic proof that modern legal ops require.
            </p>

            <h2 className="h2 mb-6">Our Team</h2>
            <p className="body text-paper-500 mb-12">
              We are a small, remote-first team of engineers and operators based in Berlin and London. We&apos;re backed by investors who believe in building utility, not just hype.
            </p>

            <div className="bg-paper-100 rounded-2xl p-12 text-center border border-border">
               <h3 className="h3 mb-4">We&apos;re hiring</h3>
               <p className="text-paper-500 mb-8">Interested in building the future of document infra?</p>
               <a href="mailto:careers@docucrm.com" className="text-brand font-medium hover:underline">View open roles →</a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
