import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRightIcon, ArrowUpRightIcon, LearnChevron } from "./icons";
import Magnet from "./magnet";
import { Tactile } from "./tactile";

type Variant = "primary" | "dark" | "outline" | "light";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-butter-100 text-navy-700 ring-1 ring-inset ring-navy-700/20 hover:bg-butter-300 active:bg-butter-300",
  dark: "bg-navy-700 text-white hover:bg-cobalt-700 active:bg-cobalt-700",
  outline: "border-2 border-ink-900 bg-white text-ink-900 hover:bg-ink-900 hover:text-white",
  light: "bg-white text-ink-900 hover:bg-ice-50",
};

// Fixed plate each keycap button sits on, one per non-primary variant.
const PLATES: Record<Exclude<Variant, "primary">, string> = {
  dark: "#1a2a3b",
  outline: "var(--color-ink-900)",
  light: "color-mix(in srgb, var(--color-cobalt-700) 30%, var(--color-ice-100))",
};

const BASE =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-[background-color,color,transform] duration-[var(--duration-quick)] active:scale-[0.98] aria-disabled:pointer-events-none aria-disabled:opacity-50";

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; external?: boolean };

/** Every call-to-action on the site is a link; there are no fake buttons. */
export function ButtonLink({ variant = "primary", external, className = "", children, ...rest }: ButtonLinkProps) {
  const ext = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const link = (
    <Link {...rest} {...ext} className={`${BASE} ${VARIANTS[variant]} ${className}`}>
      {children}
      {!external && variant === "primary" && <ArrowRightIcon size={16} className="arrow-nudge" />}
      {external && <ArrowUpRightIcon size={16} className="transition-transform duration-[var(--duration-fast)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </Link>
  );
  // Butter buttons lean toward the pointer (Magnet ignores touch and reduced-motion users); the rest press like a keycap.
  return variant === "primary" ? <MagnetButton>{link}</MagnetButton> : <Tactile plate={PLATES[variant]}>{link}</Tactile>;
}

export function MagnetButton({ children, wrapperClassName }: { children: ReactNode; wrapperClassName?: string }) {
  return (
    <Magnet padding={60} magnetStrength={4} maxOffset={10} wrapperClassName={wrapperClassName}>
      {children}
    </Magnet>
  );
}

/** Text link with a chevron that opens into an arrow on hover. */
export function MoreLink({ className = "", children, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...rest}
      className={`t-learn inline-flex min-h-11 items-center gap-1.5 font-semibold text-cobalt-700 underline-offset-4 hover:underline ${className}`}
    >
      {children}
      <LearnChevron />
    </Link>
  );
}

/** Navy circle holding an arrow; sits beside text, never glued into it. */
export function ArrowChip({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy-700 text-white ${className}`}
    >
      <ArrowUpRightIcon size={16} />
    </span>
  );
}

type SectionHeadProps = {
  kicker?: string;
  title: ReactNode;
  note?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
};

/** narendramodi.in pattern: a kicker, a large serif statement, an optional side note on a cobalt rule. */
export function SectionHead({ kicker, title, note, tone = "light", as: Tag = "h2", id }: SectionHeadProps) {
  const dark = tone === "dark";
  const isPageTitle = Tag === "h1";
  const kickerClass = `text-kicker font-bold ${dark ? "text-butter-100" : "text-cobalt-700"}`;
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-end">
      <div className="min-w-0">
        {kicker && !isPageTitle && <p className={kickerClass}>{kicker}</p>}
        <Tag
          id={id}
          data-lines
          className={`font-serif text-display-l [overflow-wrap:break-word] ${isPageTitle ? "" : "mt-2"} ${dark ? "text-white" : "text-ink-900"}`}
        >
          {/* the page name sits inside the h1 so the heading says what the page is, not only its slogan */}
          {kicker && isPageTitle && <span className={`mb-2 block font-sans leading-normal ${kickerClass}`}>{kicker} </span>}
          {title}
        </Tag>
      </div>
      {note && (
        <p className={`border-l-4 border-cobalt-400 pl-5 text-lead font-semibold ${dark ? "text-white" : "text-ink-700"}`}>
          {note}
        </p>
      )}
    </div>
  );
}

/** Renders copy with [[double brackets]] around a phrase as that phrase over a hand-drawn line. */
export function Marked({ text }: { text: string }) {
  return text.split(/\[\[(.+?)\]\]/).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="hl">
        {part}
        <svg aria-hidden="true" viewBox="0 0 100 20" preserveAspectRatio="none">
          <path d="M0 15 Q 25 5, 50 15 T 100 12" pathLength={1} />
        </svg>
      </mark>
    ) : (
      part
    ),
  );
}

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-4 md:px-6 lg:px-8 ${className}`}>{children}</div>;
}
