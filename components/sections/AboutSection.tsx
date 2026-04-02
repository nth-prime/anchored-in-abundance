import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const story = [
  "For a long time, I lived shaped by what others said about me.",
  "The experiences I went through, the words spoken over me, and the things I believed about myself began to define who I thought I was.",
  "But over time, through faith, guidance, and the willingness to look deeper, something began to change.",
  "I started to understand my identity not based on what I had been through, but on who I was created to be.",
  "That journey wasn't quick or easy, and it's still continuing.",
  "Now I feel called to walk alongside other women in that same journey with compassion, honesty, accountability, and care.",
];

export function AboutSection() {
  return (
    <section className="section-shell bg-[var(--color-background)] py-20 sm:py-24">
      <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal className="soft-card rounded-[2rem] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
            A little about me
          </p>
          <p className="mt-5 font-heading text-4xl leading-tight text-[var(--color-text-primary)] sm:text-5xl">
            The heart behind Anchored in Abundance is lived experience,
            healing, and calling.
          </p>
          <p className="mt-6 text-base text-[var(--color-text-secondary)]">
            This work begins with one woman helping another remember that she
            is loved, valuable, and not beyond hope.
          </p>
        </Reveal>

        <Reveal delay={100} className="space-y-4 text-lg text-[var(--color-text-secondary)]">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-3 font-heading text-3xl text-[var(--color-text-primary)]">
            Because when someone is truly seen and heard, healing begins.
          </p>
          <p className="text-base">
            The long-term vision reaches beyond coaching into workshops,
            practical support, and a stronger community presence, but it begins
            here with a safe conversation and a steady next step.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
