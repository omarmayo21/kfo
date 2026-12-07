import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/ui/PageHeader';
import { Reveal } from '@/components/ui/Reveal';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CtaBanner } from '@/components/sections/home/CtaBanner';
import { getContent } from '@/lib/content';
import { ClientTile } from '@/components/sections/shared/ClientTile';

export async function generateMetadata({
  params: { locale }
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'meta.clients' });
  return buildMetadata({ locale, title: t('title'), description: t('description'), path: '/our-clients' });
}

export default async function OurClientsPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const { assets, clients } = await getContent();
  const t = await getTranslations({ locale, namespace: 'pages.clients' });

  return (
    <>
      <PageHeader
        image={assets.pageHeaders.clients}
        label={t('label')}
        title={t('heading')}
        text={t('text')}
        crumbs={[{ label: t('heading') }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <SectionLabel>{t('label')}</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <SectionHeading className="mt-5">{t('heading')}</SectionHeading>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((client, i) => (
              <Reveal key={client.id} delay={(i % 10) * 0.04}>
                <ClientTile
                  src={client.src}
                  alt={client.name}
                  variant="grid"
                  sizes="(min-width: 1024px) 220px, (min-width: 640px) 33vw, 50vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
