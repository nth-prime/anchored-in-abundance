import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const offers = [
  "You'll be invited to share your story at your pace, in your own way.",
  "You'll be met with compassion, not judgment.",
  "You'll be heard deeply, sometimes in ways you may not have experienced before.",
  "Through thoughtful questions and honest conversation, clarity begins to take shape.",
  "You begin to hear your own voice again, and healing, direction, and purpose can start to unfold.",
];

export function SpaceOffersSection() {
  return (
    <section className="section-shell bg-[var(--color-background-alt)] py-20 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <Reveal className="space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
            What this space offers
          </p>
          <h2 className="font-heading text-5xl leading-none sm:text-6xl">
            Support that feels grounded, gentle, and honest
          </h2>
          <div className="space-y-4 text-lg text-[var(--color-text-secondary)]">
            {offers.map((offer) => (
              <p key={offer}>{offer}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="soft-card overflow-hidden rounded-[2rem] p-3">
            <div className="drift-image overflow-hidden rounded-[1.5rem]">
              <Image
                src="/images/journal-faith.jpeg"
                alt="A warm journal and cross arrangement in soft light"
                width={1400}
                height={1200}
                className="h-[480px] w-full object-cover"
              />
            </div>
          </div>
          <div className="soft-card absolute -bottom-6 left-6 max-w-xs rounded-[1.5rem] p-5">
            <p className="font-heading text-2xl text-[var(--color-text-primary)]">
              Listening is the starting point
            </p>
            <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
              When someone feels safe enough to speak honestly, hope and
              direction have room to return.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
