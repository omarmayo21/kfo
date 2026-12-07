import Image from 'next/image';

/**
 * Client logo tile.
 *
 * One component for every place a client logo appears, so the surface, the logo
 * size and the hover live in one file: the home marquee (`variant="marquee"`) and
 * the clients page grid (`variant="grid"`). Sizing and the hover itself are in
 * globals.css under `.client-tile`.
 */
/** Literal class strings so Tailwind emits both variants (no string building). */
const VARIANT_CLASS = {
  marquee: 'client-tile client-tile--marquee',
  grid: 'client-tile client-tile--grid'
} as const;

export function ClientTile({
  src,
  alt,
  variant,
  sizes
}: {
  src: string;
  alt: string;
  variant: 'marquee' | 'grid';
  sizes: string;
}) {
  return (
    <div className={`${VARIANT_CLASS[variant]} group`}>
      <Image
        src={src}
        alt={alt}
        width={220}
        height={96}
        sizes={sizes}
        className="client-logo logo-blend"
      />
      <span
        className="client-rule pointer-events-none absolute inset-x-5 bottom-0 h-px origin-center scale-x-0 bg-gold/80"
        aria-hidden
      />
    </div>
  );
}
