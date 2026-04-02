import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const points = [
  "You feel like you've lost sight of who you really are.",
  "You've been shaped by what others have said, what you've experienced, or what you've had to endure.",
  "You carry things quietly, and you're not sure how to let them go.",
  "You want clarity, peace, and direction, but something keeps you feeling stuck.",
  "Maybe you've been trying to figure it out on your own for a long time.",
];

export function RecognitionSection() {
  return (
    <section
      id="recognition"
      className="section-shell bg-[var(--color-background)] py-20 sm:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
            Recognition
          </p>
          <h2 className="mt-4 font-heading text-5xl leading-none sm:text-6xl">
            Maybe this feels familiar...
          </h2>
          <div className="mt-8 space-y-5 text-lg text-[var(--color-text-secondary)]">
            {points.map((point) => (
              <p key={point}>{point}</p>
            ))}
          </div>
          <p className="mt-8 font-heading text-3xl text-[var(--color-text-primary)]">
            You&apos;re not alone, and you don&apos;t have to stay here.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
