import type { SVGProps } from "react";
import type { SocialNetwork } from "@/data/types";

/** Brand glyphs drawn as inline SVG so we never lean on emoji. */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M14 8.5V7c0-.8.4-1.2 1.3-1.2H17V3h-2.4C12 3 11 4.5 11 6.6V8.5H9V11h2v9h3v-9h2.1l.4-2.5H14z"
        fill="currentColor"
      />
    </svg>
  );
}

/** X (formerly Twitter) */
export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <path
        d="M4 4l7 9.2L4.3 20H6l5.8-6.2L16 20h4l-7.3-9.6L19.5 4H18l-5.4 5.9L8.2 4H4z"
        fill="currentColor"
      />
    </svg>
  );
}

const MAP = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
} as const;

export function SocialGlyph({
  network,
  ...props
}: { network: SocialNetwork } & SVGProps<SVGSVGElement>) {
  const Cmp = MAP[network];
  return <Cmp {...props} />;
}

/** UNOCODE pressmark — a tiny printer's colophon. */
export function Colophon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden {...props}>
      <rect x="1" y="1" width="38" height="38" rx="3" stroke="currentColor" strokeWidth="2" />
      <path d="M9 28V12h5.5c2.6 0 4 1.4 4 3.6 0 1.7-1 2.9-2.6 3.3L19 28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
      <path d="M22 20a5 5 0 0110 0 5 5 0 01-10 0z" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}
