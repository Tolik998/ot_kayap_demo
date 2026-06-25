import { restaurant } from './restaurant';

/** JSON-LD structured data (schema.org Restaurant) for SEO / rich results. */
export function restaurantJsonLd(baseUrl = 'https://ot-kauap.kz') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    description:
      'Шашлычная Ot Kauap в Караганде (Майкудук): только халяль, все виды шашлыка — жареные и сырые навынос. Доставка и самовывоз. Рейтинг 4.9.',
    url: baseUrl,
    servesCuisine: ['Barbecue', 'Grill', 'Halal', 'Kebab'],
    priceRange: '₸₸',
    telephone: restaurant.phone,
    image: [
      'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=1600&q=80',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '11-й квартал, ст16/5',
      addressLocality: restaurant.city,
      addressRegion: restaurant.region,
      addressCountry: restaurant.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    openingHours: 'Mo-Su 11:00-23:00',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
      bestRating: 5,
    },
    servesCuisineNote: 'Halal',
    hasMenu: `${baseUrl}/ru#menu`,
    sameAs: [restaurant.social.instagram],
  };
}
