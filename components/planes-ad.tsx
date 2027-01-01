import Image from "next/image";
import { cn } from "@/lib/utils";

/* Planes, shown: its components' own thumbnails in a stack that keeps
   turning over, then its name, what it is and what it does in its own words
   (src/data/projects.ts), and one inked button. The whole card is the link.

   The layout places it: in a third column beside the page where the screen
   has room for one (from 1500px, when the rail's small card steps aside),
   and at the foot of the page on narrow screens, which have no rail.

   The stack is the Stack lesson's: each layer behind sits 14px higher and
   5% smaller. Three show at a time. Every 3s the front one carries on a step
   forward and fades, the two behind step up, and the next arrives at the
   back (0.6s); so each thumbnail runs the same loop, one step apart. Still
   under reduced motion. Corners nest: 20px on the card, 8px in, 12px on the
   picture's tray. */
const THUMBS = ["silk-strand-hero", "waitlist-4", "cta-5", "pricing-2", "hyperspace", "text-cylinder", "galaxy"];
const LIFT = 14;
const STEP = 0.05;
const HOLD = 3; // seconds each thumbnail spends in front
const MOVE = 0.6; // seconds a step takes
const LOOP = HOLD * THUMBS.length;
const MARK = "url(/planes-mark.svg) center / contain no-repeat";

/* Slot 0 is the front, 1 and 2 behind it; -1 and 3 are the unseen ones
   either side, where a layer leaves and arrives. Each slot is also 1px
   further away: the stack is a 3D context, so which layer is on top comes
   from the same transform that moves it. Animating z-index for that
   repainted every picture at every step, and they flickered. */
const slot = (i: number) => `translate3d(0, ${-LIFT * i}px, ${-i}px) scale(${1 - STEP * i})`;
// One layer's loop, from the front: out, unseen until two steps from the
// end, then in at the back and up a slot per step. Each stop is where a
// step ends; the move into it starts MOVE earlier.
const STOPS = [
  { at: 1, from: 0, to: -1 },
  { at: THUMBS.length - 2, from: 3, to: 2 },
  { at: THUMBS.length - 1, from: 2, to: 1 },
  { at: THUMBS.length, from: 1, to: 0 },
];
const pct = (seconds: number) => `${+((seconds / LOOP) * 100).toFixed(3)}%`;
const seen = (i: number) => (i < 0 || i > 2 ? 0 : 1);
const TURN = `
@keyframes planes-stack {
  0% { transform: ${slot(0)}; opacity: 1 }
${STOPS.map(
  ({ at, from, to }) => `  ${pct(at * HOLD - MOVE)} { transform: ${slot(from)}; opacity: ${seen(from)}; animation-timing-function: cubic-bezier(0.32, 0.72, 0, 1) }
  ${pct(at * HOLD)} { transform: ${slot(to)}; opacity: ${seen(to)} }`,
).join("\n")}
}
@media (prefers-reduced-motion: no-preference) {
  .planes-stack > img {
    animation: planes-stack ${LOOP}s linear var(--at) infinite;
  }
}`;

export function PlanesCard({
  href,
  tagline,
  description,
  className,
}: {
  href: string;
  tagline: string;
  description: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group block rounded-[20px] bg-card p-2 text-sm ring-1 ring-border outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <style href="planes-stack" precedence="default">
        {TURN}
      </style>
      <span
        aria-hidden
        className="block overflow-hidden rounded-[12px] bg-muted px-[16px] pb-[16px] dark:bg-muted"
        style={{ paddingTop: 16 + LIFT * 2 }}
      >
        <span className="planes-stack relative block aspect-[960/557] [transform-style:preserve-3d]">
          {THUMBS.map((name, i) => (
            <Image
              key={name}
              src={`/planes/thumb-${name}.webp`}
              alt=""
              width={960}
              height={557}
              sizes="240px"
              unoptimized
              // Decoded before it is drawn: a picture still decoding paints
              // as a blank for a frame when its layer is redrawn.
              decoding="sync"
              className="absolute inset-0 size-full origin-top rounded-[8px] outline-1 -outline-offset-1 outline-foreground/10 will-change-[transform,opacity]"
              style={
                {
                  transform: slot(Math.min(i, 3)),
                  opacity: i < 3 ? 1 : 0,
                  // Layer i begins where the loop has it in slot i.
                  "--at": `${-HOLD * ((THUMBS.length - i) % THUMBS.length)}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      </span>
      <span className="block px-3 pt-4 pb-3">
        <span className="flex items-center gap-1.5 text-muted-foreground">
          {/* The mark in the text's colour: a mask, since an <img> cannot take one. */}
          <span aria-hidden className="h-3.5 w-[11px] bg-current" style={{ mask: MARK, WebkitMask: MARK }} />
          Planes
        </span>
        <span className="mt-1.5 block text-lg leading-snug font-medium text-balance text-foreground">
          {tagline}
        </span>
        <span className="mt-2 block text-pretty text-muted-foreground">{description}</span>
        <span className="transition-opacity duration-150 mt-4 flex h-[44px] items-center justify-center gap-1.5 rounded-[10px] bg-foreground font-medium text-background group-hover:opacity-90">
          Visit Planes
          <Go />
        </span>
      </span>
    </a>
  );
}

/* The button's arrow: lucide's chevron-right, which becomes its arrow-right
   under the pointer or focus. One drawing: the head slides 4 units to the
   arrow's tip while the shaft grows back out of it. */
export function Go() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path
        d="M19 12H5"
        strokeDasharray="14"
        className="opacity-0 transition-[stroke-dashoffset,opacity] duration-150 [stroke-dashoffset:14] group-hover:opacity-100 group-hover:[stroke-dashoffset:0] group-focus-visible:opacity-100 group-focus-visible:[stroke-dashoffset:0]"
      />
      <path
        d="m9 18 6-6-6-6"
        className="transition-transform duration-150 group-hover:translate-x-[4px] group-focus-visible:translate-x-[4px]"
      />
    </svg>
  );
}


export function PlanesCompactAd({ href, tagline, className }: { href: string; tagline: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group block rounded-[20px] bg-card p-3 text-sm ring-1 ring-border outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="flex items-center gap-2.5">
        <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground">
          {/* The mark in the card's colour: a mask, since an <img> cannot take one. */}
          <span className="h-3.5 w-[11px] bg-card" style={{ mask: MARK, WebkitMask: MARK }} />
        </span>
        <span className="text-base font-medium text-foreground">Planes</span>
      </span>
      <span className="mt-2.5 block text-pretty text-muted-foreground">{tagline}</span>
      <span className="transition-opacity duration-150 mt-3 flex h-[40px] items-center justify-center gap-1.5 rounded-[8px] bg-foreground font-medium text-background group-hover:opacity-90">
        Visit Planes
        <Go />
      </span>
    </a>
  );
}
