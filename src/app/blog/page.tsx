import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/Card";
import Link from "next/link";

const posts = [
  { title: "The Problem with e-Signature Silos", date: "May 12, 2024", excerpt: "Why having your contracts separate from your contact data is costing you deals." },
  { title: "Understanding GDPR Crypto-shredding", date: "April 28, 2024", excerpt: "How to handle the right to erasure without breaking your legal audit trails." },
  { title: "3 Templates Every Agency Needs", date: "April 15, 2024", excerpt: "From MSAs to Change Orders, how to protect your margins with better contracts." },
];

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-20">
            <h1 className="h1 mb-4">Operator Journal</h1>
            <p className="body-lg text-paper-500">Guides and insights on sales ops, legal tech, and building small teams.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, i) => (
              <Link key={i} href="#">
                <Card hoverable className="h-full flex flex-col">
                  <div className="text-xs font-semibold text-paper-400 mb-4">{post.date}</div>
                  <h3 className="h3 mb-4">{post.title}</h3>
                  <p className="text-paper-500 flex-grow">{post.excerpt}</p>
                  <div className="mt-8 text-brand font-medium">Read more →</div>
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
