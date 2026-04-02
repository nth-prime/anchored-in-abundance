import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  return (
    <section className="section-shell relative flex min-h-[92vh] items-end overflow-hidden bg-[#1f1711] text-white">
      <Image
        src="/images/hero-light.jpeg"
        alt="Golden light pouring across a calm horizon"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-[var(--color-overlay)]" />
      <div className="hero-glow absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(212,183,126,0.33),transparent_58%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,12,9,0.18)_0%,rgba(16,12,9,0.54)_68%,rgba(16,12,9,0.76)_100%)]" />

      <Container className="relative z-10 pb-20 pt-32 sm:pb-24 sm:pt-36">
        <div className="max-w-3xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.42em] text-[rgba(242,226,194,0.84)]">
              Anchored in Abundance
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-5 max-w-4xl font-heading text-6xl leading-[0.92] sm:text-7xl lg:text-[5.5rem]">
              A safe place to be seen, heard, and rediscover who you are
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[rgba(255,247,238,0.86)] sm:text-xl">
              You are not who the world told you that you are. A gentle,
              faith-centered space for healing, identity, and purpose.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/contact">Begin your journey</Button>
              <Button href="#recognition" variant="secondary">
                Learn more
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
