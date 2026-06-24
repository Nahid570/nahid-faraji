import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactLinks } from "@/components/contact/ContactLinks";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch for remote mobile engineering roles.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description={`Open to remote full-time and contract roles. ${siteConfig.remoteAvailability}`}
      />

      <div className="grid min-w-0 gap-8 lg:grid-cols-2 lg:gap-10">
        <ContactLinks />

        <div className="min-w-0 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <h2 className="text-lg font-semibold tracking-tight">Send a message</h2>
          <p className="mt-1 text-sm text-muted">
            Prefer a quick note? Fill out the form and it&apos;ll land in my inbox.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
