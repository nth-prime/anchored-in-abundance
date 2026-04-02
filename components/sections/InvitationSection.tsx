import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function InvitationSection() {
  return (
    <section className="section-shell bg-[var(--color-background-deep)] py-20 sm:py-24">
      <Container>
        <Reveal className="soft-card mx-auto max-w-4xl rounded-[2rem] px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[var(--color-accent)]">
            Invitation
          </p>
          <h2 className="mt-4 font-heading text-5xl leading-none sm:text-6xl">
            When you feel ready, this is a place you can begin
          </h2>
          <div className="mt-8 space-y-3 text-lg text-[var(--color-text-secondary)]">
            <p>You don&apos;t have to have everything figured out.</p>
            <p>You don&apos;t have to know exactly what to say.</p>
            <p>You don&apos;t even have to be sure where to start.</p>
            <p>You just have to be willing to take one step.</p>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href="/contact">Begin your journey</Button>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Or simply reach out to start a conversation.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
