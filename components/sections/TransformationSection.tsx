import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const shifts = [
  ["From feeling unseen", "To knowing your value"],
  ["From confusion and overwhelm", "To clarity and direction"],
  ["From carrying everything alone", "To being supported and understood"],
  [
    "From believing what others have said about you",
    "To discovering who you truly are",
  ],
  ["From surviving", "To living with purpose and peace"],
];

export function TransformationSection() {
  return (
    <section className="section-shell bg-[var(--color-background)] py-20 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
            Transformation
          </p>
          <h2 className="mt-4 font-heading text-5xl leading-none sm:text-6xl">
            When things begin to shift
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shifts.map(([from, to], index) => (
            <Reveal
              key={from}
              delay={index * 70}
              className="soft-card rounded-[1.75rem] p-6"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-text-secondary)]">
                {from}
              </p>
              <p className="mt-4 font-heading text-3xl leading-tight text-[var(--color-text-primary)]">
                {to}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-12 max-w-3xl text-center">
          <p className="font-heading text-3xl text-[var(--color-text-primary)] sm:text-4xl">
            This isn&apos;t about becoming someone new. It&apos;s about
            returning to who you&apos;ve always been.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
