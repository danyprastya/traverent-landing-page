import { siteEnv } from '@/config/env';
import { FAQ_ITEMS } from '@/constants/faqs';
import { SERVED_AREAS } from '@/constants/seo';
import { TESTIMONIAL_ITEMS } from '@/constants/testimonials';
import { MOTOR_UNITS } from '@/constants/units';
import type { BlogPostItem } from '@/types';

export function HomeJsonLd() {
  const sameAs = [siteEnv.instagramUrl, siteEnv.facebookUrl].filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoRental',
        '@id': `${siteEnv.siteUrl}/#business`,
        name: siteEnv.siteName,
        url: siteEnv.siteUrl,
        image: `${siteEnv.siteUrl}/images/hero-section.png`,
        logo: `${siteEnv.siteUrl}/images/logo-navbar.png`,
        description:
          'Layanan sewa motor murah di Bandung dengan unit matic terbaru & terawat, fasilitas 2 helm SNI, 2 jas hujan, serta layanan antar-jemput hotel.',
        telephone: siteEnv.whatsappNumber ? `+${siteEnv.whatsappNumber}` : undefined,
        email: siteEnv.contactEmail || undefined,
        priceRange: 'Rp 85.000 - Rp 145.000',
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteEnv.businessAddress,
          addressLocality: 'Bandung',
          addressRegion: 'Jawa Barat',
          postalCode: '40243',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteEnv.geoLat,
          longitude: siteEnv.geoLng,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '07:00',
            closes: '21:00',
          },
        ],
        sameAs: sameAs.length > 0 ? sameAs : undefined,
        areaServed: SERVED_AREAS.map((area) => ({
          '@type': 'Place',
          name: area.name,
        })),
        review: TESTIMONIAL_ITEMS.map((item) => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: item.authorName,
          },
          reviewBody: item.quote.id,
        })),
        makesOffer: MOTOR_UNITS.map((unit) => ({
          '@type': 'Offer',
          name: `Sewa ${unit.name} (${unit.cc} cc)`,
          priceCurrency: 'IDR',
          price: unit.weekdayRates[0],
          availability: 'https://schema.org/InStock',
          itemOffered: {
            '@type': 'Product',
            name: unit.name,
            image: `${siteEnv.siteUrl}${unit.image}`,
          },
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${siteEnv.siteUrl}/#website`,
        url: siteEnv.siteUrl,
        name: siteEnv.siteName,
        inLanguage: ['id-ID', 'en-US'],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteEnv.siteUrl}/#faqpage`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question.id,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer(siteEnv.whatsappDisplay).id,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostJsonLd({ post }: { post: BlogPostItem }) {
  const articleUrl = `${siteEnv.siteUrl}/blog/${post.slug}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${articleUrl}#article`,
        headline: post.title.id,
        description: post.excerpt.id,
        keywords: post.keywords.join(', '),
        articleSection: post.category.id,
        image: `${siteEnv.siteUrl}${post.coverImage}`,
        datePublished: post.publishedIso,
        dateModified: post.publishedIso,
        author: {
          '@type': 'Organization',
          name: post.author,
          url: siteEnv.siteUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: siteEnv.siteName,
          logo: {
            '@type': 'ImageObject',
            url: `${siteEnv.siteUrl}/images/logo-navbar.png`,
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': articleUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: siteEnv.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Artikel',
            item: `${siteEnv.siteUrl}/#blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title.id,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
