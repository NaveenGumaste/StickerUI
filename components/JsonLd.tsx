import { absoluteUrl, SITE_LANGUAGE, type buildRouteMetadata } from '@/lib/site-url';

export function PageJsonLd({
  metadata,
  type = 'WebPage',
}: {
  metadata: ReturnType<typeof buildRouteMetadata>;
  type?: 'WebPage' | 'CollectionPage';
}) {
  const url = metadata.alternates.canonical;
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name: metadata.title,
        description: metadata.description,
        image: metadata.openGraph.images[0].url,
        inLanguage: SITE_LANGUAGE,
        isPartOf: { '@id': `${absoluteUrl('/')}/#website` },
      }}
    />
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}
