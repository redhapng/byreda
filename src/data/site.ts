export const site = {
  name: 'Reda',
  url: 'https://byreda.art',
  email: 'redaa.badredine@gmail.com',
  whatsapp: 'https://wa.me/212656452537',
  instagram: 'https://instagram.com/redapng',
  x: 'https://x.com/redapng',
};

// Facts only Reda can supply. While a value is null, the legal pages show a marked placeholder.
export const legal: Record<'name' | 'address' | 'cndp' | 'retention' | 'payment' | 'refund' | 'rights' | 'law', string | null> = {
  name: null, // full legal name or registered business name
  address: null, // postal address for legal notices
  cndp: null, // CNDP declaration or authorisation number
  retention: null, // e.g. "12 months after our last message"
  payment: null, // e.g. "50% up front, 50% on delivery, by bank transfer"
  refund: null, // what happens when a client cancels, per stage
  rights: null, // what the client may do with the design, and when that starts
  law: null, // governing law and courts
};

export const updated = '22 December 2026';

export const packages = [
  { name: 'Quick Hit', price: '$35', items: ['1 thumbnail', '2 revisions', 'Checked at phone size'] },
  { name: 'Creator Pack', price: '$180', items: ['8 thumbnails', 'One consistent visual style', 'Priority delivery'] },
  { name: 'Feature Design', price: '$350', items: ['A hero thumbnail concept', 'Advanced photo manipulation', 'Full strategy direction'] },
];
