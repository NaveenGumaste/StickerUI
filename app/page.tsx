import { StickerUIApp } from '@/components/StickerUIApp';
import { JsonLd } from '@/components/JsonLd';
import {
  absoluteUrl,
  ROOT_DESCRIPTION,
  SITE_LANGUAGE,
  SITE_NAME,
} from '@/lib/site-url';

export default function HomePage() {
  const homeUrl = absoluteUrl('/');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}/#website`,
        url: homeUrl,
        name: SITE_NAME,
        description: ROOT_DESCRIPTION,
        inLanguage: SITE_LANGUAGE,
        publisher: {
          '@id': `${homeUrl}/#org`,
        },
      },
      {
        '@type': 'Organization',
        '@id': `${homeUrl}/#org`,
        name: SITE_NAME,
        url: homeUrl,
        logo: absoluteUrl('/icons/icon-512.png'),
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${homeUrl}/#app`,
        name: SITE_NAME,
        applicationCategory: 'DesignApplication',
        operatingSystem: 'Web',
        description: ROOT_DESCRIPTION,
        url: homeUrl,
        publisher: {
          '@id': `${homeUrl}/#org`,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <StickerUIApp />
    </>
  );
}
