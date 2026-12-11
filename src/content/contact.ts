export const contact = {
  address: 'No. 7, CLC Works Road, Chromepet, Chennai 600044',
  phone: '+91 94448 53737',
  phoneHref: '+919444853737',
  email: 'care@ortho3trio.com',
  hours: 'Monday–Saturday, 9:00 AM–8:00 PM',
} as const;

export function getWhatsAppHref(message = "Hello, I'd like to book a consultation at Ortho3Trio.") {
  const number = contact.phoneHref.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Dr. Rela Institute & Medical Centre, ${contact.address}`)}`;

export const clinicCoordinates = '12.9551015,80.1376539';
