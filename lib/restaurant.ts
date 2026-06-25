/**
 * Central configuration for "Ot Kauap" — halal shashlik / grill takeaway.
 * Single source of truth for contacts, social links, geo and hours.
 */

export const restaurant = {
  name: 'Ot Kauap',
  kind: 'Шашлычная',
  city: 'Караганда',
  region: 'Майкудук',
  country: 'KZ',
  address: '11-й квартал, ст16/5, Майкудук, Караганда',
  addressFull:
    '11-й квартал, ст16/5, Майкудук м-н, Алихана Бокейхана район, Караганда',

  phone: '+7 777 262 94 94',
  phoneRaw: '77772629494',

  // TODO: уточнить время закрытия у клиента — пока заглушка.
  hours: {
    open: '11:00',
    close: '23:00',
    label: 'Открыто ежедневно с 11:00',
  },

  avgCheck: 6500,
  halal: true,

  rating: {
    value: 4.9,
    count: 268,
  },

  // Maikuduk district, Karaganda — placeholder for the map embed.
  geo: {
    lat: 49.8916,
    lng: 73.1469,
  },

  social: {
    instagram: 'https://www.instagram.com/ot_kauap_krg',
    instagramHandle: '@ot_kauap_krg',
  },

  links: {
    whatsapp:
      'https://api.whatsapp.com/send/?phone=77772629494&text=Здравствуйте!%20Хочу%20сделать%20заказ.',
  },
} as const;

/** WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? 'Здравствуйте! Хочу сделать заказ.';
  return `https://api.whatsapp.com/send/?phone=${restaurant.phoneRaw}&text=${encodeURIComponent(
    text,
  )}`;
}

export const WHATSAPP_DEFAULT = whatsappLink();
