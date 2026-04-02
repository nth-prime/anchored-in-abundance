import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start the conversation with Anchored in Abundance in a way that feels safe and simple.",
};

export default function ContactPage() {
  return (
    <div className="section-shell bg-[var(--color-background)] pt-28 pb-20 sm:pt-32">
      <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
              Contact
            </p>
            <h1 className="font-heading text-5xl leading-none text-[var(--color-text-primary)] sm:text-6xl">
              You can start here
            </h1>
            <div className="max-w-xl space-y-4 text-lg text-[var(--color-text-secondary)]">
              <p>You don&apos;t have to have the right words.</p>
              <p>You don&apos;t have to explain everything perfectly.</p>
              <p>Just share what feels comfortable.</p>
              <p>This is simply a place to begin.</p>
            </div>
          </div>

          <div className="soft-card rounded-[2rem] p-7 sm:p-8">
            <p className="font-heading text-3xl text-[var(--color-text-primary)]">
              What to expect
            </p>
            <div className="mt-4 space-y-3 text-[var(--color-text-secondary)]">
              <p>I personally read every message and will respond with care.</p>
              <p>
                This space is designed for faith-centered coaching and support,
                not emergency or medical care.
              </p>
              <p>
                If you are in immediate danger or crisis, call emergency
                services or a local crisis resource right away.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="soft-card rounded-[2rem] p-6 sm:p-8">
          <ContactForm />
        </Reveal>
      </Container>
    </div>
  );
}
