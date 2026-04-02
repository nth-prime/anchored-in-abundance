"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/validation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isScrolled ? "py-3" : "py-5",
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between rounded-full border px-4 py-3 transition-all duration-500 sm:px-6",
            isScrolled
              ? "border-[rgba(222,211,199,0.82)] bg-[rgba(247,243,238,0.82)] shadow-[0_16px_42px_-28px_rgba(52,36,18,0.45)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Link href="/" aria-label="Anchored in Abundance home">
            <BrandMark compact className="max-w-[14rem] sm:max-w-none" />
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-[var(--color-text-secondary)] md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors duration-300 hover:text-[var(--color-text-primary)]"
              >
                {item.label}
              </Link>
            ))}
            <Button href="/contact" className="px-5">
              Begin your journey
            </Button>
          </nav>

          <Link
            href="/contact"
            className="text-sm font-semibold text-[var(--color-text-primary)] md:hidden"
          >
            Begin
          </Link>
        </div>
      </Container>
    </header>
  );
}
