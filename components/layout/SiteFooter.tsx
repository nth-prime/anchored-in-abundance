import Link from "next/link";

import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border-soft)] bg-[rgba(239,231,221,0.72)] py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <BrandMark />
          <p className="max-w-xl text-sm text-[var(--color-text-secondary)]">
            A gentle, faith-centered space for healing, identity, and purpose.
          </p>
        </div>

        <div className="space-y-2 text-sm text-[var(--color-text-secondary)] md:text-right">
          <p>
            <Link href="/contact" className="hover:text-[var(--color-text-primary)]">
              Contact
            </Link>
          </p>
          <p>
            <a
              href="https://anchoredinabundance.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--color-text-primary)]"
            >
              anchoredinabundance.org
            </a>
          </p>
          <p>A place to be heard with care and guided with integrity.</p>
        </div>
      </Container>
    </footer>
  );
}
