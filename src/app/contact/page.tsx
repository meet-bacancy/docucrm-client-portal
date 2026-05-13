"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="section-padding">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <h1 className="h1 mb-6">Talk to us.</h1>
              <p className="body-lg text-paper-500 mb-12">
                Whether you have questions about security, need a custom demo, or want to join the early access program, we&apos;re here to help.
              </p>

              <div className="space-y-8">
                 <div>
                    <h4 className="font-semibold mb-2">Email</h4>
                    <p className="text-brand">hello@docucrm.com</p>
                 </div>
                 <div>
                    <h4 className="font-semibold mb-2">Office</h4>
                    <p className="text-paper-500">Remote-first. Team in Berlin &amp; London.</p>
                 </div>
              </div>
            </div>

            <div className="bg-surface border border-border rounded-xl p-8 shadow-e2">
               <h3 className="h3 mb-8">Book a demo</h3>
               <div className="aspect-video bg-paper-50 rounded-lg border border-dashed border-paper-300 flex items-center justify-center text-paper-400 mb-8">
                  Calendar Embed Placeholder
               </div>
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Name</label>
                        <input type="text" className="w-full h-10 px-3 rounded border border-paper-300 focus:ring-2 focus:ring-brand/20 outline-none" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <input type="email" className="w-full h-10 px-3 rounded border border-paper-300 focus:ring-2 focus:ring-brand/20 outline-none" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-medium">Company</label>
                     <input type="text" className="w-full h-10 px-3 rounded border border-paper-300 focus:ring-2 focus:ring-brand/20 outline-none" />
                  </div>
                  <Button className="w-full" type="submit">Send request</Button>
               </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
