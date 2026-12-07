'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { useContent } from '@/components/ContentProvider';

/**
 * Clients marquee — 2 rows scrolling in opposite directions, pausing on hover.
 * Logos show their own colours, at full size inside framed white tiles, and lift
 * with a slight scale on hover. Logo JPGs have white backgrounds →
 * mix-blend-multiply blends that white into the tile. Directions flip in RTL.
 */
export function ClientsMarquee() {
  const { clientsRowA, clientsRowB } = useContent();
  const t = useTranslations('clients');

  const row = (items: typeof clientsRowA, reverse: boolean) => (
    <div className="marquee-row overflow-hidden py-1" dir="ltr">
      <div
        className={`marquee-track gap-5 pe-5 sm:gap-6 sm:pe-6 lg:gap-7 lg:pe-7 ${
          reverse ? 'marquee-track-slow' : ''
        }`}
      >
        {/* Duplicate the set for a seamless loop */}
        {[...items, ...items].map((client, i) => (
          <div
            key={`${client.id}-${i}`}
            className="client-tile group relative flex h-28 w-48 shrink-0 items-center justify-center overflow-hidden rounded-[3px] border border-ink/8 bg-white px-4 py-3 shadow-card sm:h-32 sm:w-60 sm:px-5 sm:py-3.5 lg:h-36 lg:w-72 lg:px-6 lg:py-4"
          >
            <Image
              src={client.src}
              alt={client.name}
              width={220}
              height={96}
              sizes="(min-width: 1024px) 288px, (min-width: 640px) 240px, 192px"
              className="client-logo logo-blend h-auto max-h-[80px] w-auto max-w-full object-contain sm:max-h-[96px] lg:max-h-[112px]"
            />
            <span
              className="client-rule pointer-events-none absolute inset-x-6 bottom-0 h-px origin-center scale-x-0 bg-gold/80"
              aria-hidden
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="relative overflow-hidden border-b border-ink/8 bg-offwhite py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel>{t('label')}</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <SectionHeading className="mt-4">{t('title')}</SectionHeading>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-textc-muted">
                {t('text')}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <ArrowLink href="/our-clients">{t('button')}</ArrowLink>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-12 space-y-4 sm:mt-14 sm:space-y-5">
        {/* Fade edges matching offwhite surface */}
        <div
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-12 bg-gradient-to-r from-offwhite via-offwhite/80 to-transparent sm:w-24 lg:w-32"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-12 bg-gradient-to-l from-offwhite via-offwhite/80 to-transparent sm:w-24 lg:w-32"
          aria-hidden
        />

        {row(clientsRowA, false)}
        {row(clientsRowB, true)}
      </div>
    </section>
  );
}
