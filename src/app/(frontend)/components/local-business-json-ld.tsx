import { business, siteDescription, siteName, siteUrl } from '@/lib/site'

/**
 * schema.org structured data for the salon. This is what lets Google, Bing and
 * AI assistants read the address, phone number and opening hours reliably
 * instead of guessing from page text.
 */
export default function LocalBusinessJsonLd() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': `${siteUrl}/#salon`,
    name: business.name,
    legalName: business.legalName,
    description: siteDescription,
    url: siteUrl,
    telephone: business.telephone,
    email: business.email,
    image: `${siteUrl}/landing-page.webp`,
    logo: `${siteUrl}/icon.ico`,
    priceRange: business.priceRange,
    currenciesAccepted: 'NOK',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      postalCode: business.postalCode,
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      addressCountry: business.addressCountry,
    },
    areaServed: [
      { '@type': 'City', name: 'Bærum' },
      { '@type': 'Place', name: 'Haslum' },
    ],
    openingHoursSpecification: business.openingHours.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    })),
    sameAs: business.sameAs,
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/appointment`,
        inLanguage: 'nb-NO',
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      result: { '@type': 'Reservation', name: `Time hos ${siteName}` },
    },
  }

  return (
    <script
      type="application/ld+json"
      // Prevent a stray "</script>" inside the data from closing the tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }}
    />
  )
}
