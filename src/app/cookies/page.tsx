import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow section-padding">
        <div className="mx-auto max-w-[800px] px-6">
          <h1 className="display-l mb-8">Cookie Policy</h1>
          <div className="prose prose-paper max-w-none">
            <p className="body-lg text-paper-500 mb-8">Last updated: February 2026</p>

            <p className="body text-paper-700 mb-8">
              This Cookie Policy explains how DocuCRM uses cookies and similar technologies to recognize you when you visit our website.
            </p>

            <h2 className="h3 mt-12 mb-4">What are cookies?</h2>
            <p className="body text-paper-700 mb-6">
              Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
            </p>

            <h2 className="h3 mt-12 mb-4">Why do we use cookies?</h2>
            <p className="body text-paper-700 mb-6">
              We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our Website to operate, and we refer to these as "essential" or "strictly necessary" cookies.
            </p>

            <h2 className="h3 mt-12 mb-4">Types of cookies we use</h2>
            <ul className="list-disc pl-6 space-y-4 body text-paper-700 mb-6">
              <li><strong>Essential:</strong> Required for the operation of the site and its core features (e.g., authentication).</li>
              <li><strong>Analytics:</strong> Help us understand how visitors interact with the site so we can improve the experience.</li>
              <li><strong>Functional:</strong> Remember your preferences and settings.</li>
            </ul>

            <h2 className="h3 mt-12 mb-4">How can I control cookies?</h2>
            <p className="body text-paper-700 mb-6">
              You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
