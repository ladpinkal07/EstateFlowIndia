/* ============================================================
   PROPERTIES-DATA.JS — Indian Luxury Property Listing Data
   Curated properties across Mumbai, Bengaluru, Delhi NCR, Goa, Hyderabad, Pune
   ============================================================ */

const PROPERTIES = [
  {
    id: 1,
    title: "The Sea Crest Penthouse",
    location: "Worli Sea Face, Mumbai",
    city: "Mumbai",
    type: "Penthouse",
    price: 185000000, // ₹18.5 Cr
    bedrooms: 5,
    bathrooms: 5,
    sqft: 4800,
    badge: "Sea Facing",
    category: "buy",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&auto=format&fit=crop&q=80",
    description: "Panoramic Arabian Sea views with a 1,200 sq.ft private sky deck, Italian marble flooring, and private elevator access."
  },
  {
    id: 2,
    title: "Alila Luxe Sky Bungalow",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    type: "Sky Bungalow",
    price: 145000000, // ₹14.5 Cr
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3900,
    badge: "Exclusive",
    category: "buy",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&auto=format&fit=crop&q=80",
    description: "Ultra-luxury duplex with double-height ceiling, private plunge pool, and bespoke interiors designed by top architects."
  },
  {
    id: 3,
    title: "Candolim Heritage Pool Villa",
    location: "Candolim, North Goa",
    city: "Goa",
    type: "Villa",
    price: 85000000, // ₹8.5 Cr
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4200,
    badge: "Featured",
    category: "buy",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&auto=format&fit=crop&q=80",
    description: "Portuguese-inspired modern tropical villa nestled amidst lush greenery, featuring an infinity pool and private garden."
  },
  {
    id: 4,
    title: "The Camellias Luxury Suite",
    location: "Golf Course Road, Gurgaon (Delhi NCR)",
    city: "Delhi NCR",
    type: "Apartment",
    price: 220000000, // ₹22.0 Cr
    bedrooms: 5,
    bathrooms: 6,
    sqft: 6500,
    badge: "Golf View",
    category: "buy",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&auto=format&fit=crop&q=80",
    description: "Overlooking an 18-hole championship golf course with access to an unmatched 7-star clubhouse and concierge."
  },
  {
    id: 5,
    title: "Palm Meadows Designer Villa",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    type: "Villa",
    price: 65000000, // ₹6.5 Cr
    bedrooms: 4,
    bathrooms: 4,
    sqft: 4600,
    badge: "Gated Estate",
    category: "buy",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1000&auto=format&fit=crop&q=80",
    description: "Contemporary Spanish architecture with landscaped private courtyard, home automation, and heated Jacuzzi."
  },
  {
    id: 6,
    title: "Indiranagar Urban Loft",
    location: "100 Feet Road, Indiranagar, Bengaluru",
    city: "Bengaluru",
    type: "Apartment",
    price: 32500000, // ₹3.25 Cr
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2450,
    badge: "New Launch",
    category: "buy",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1000&auto=format&fit=crop&q=80",
    description: "Minimalist Scandinavian aesthetics with floor-to-ceiling glass, wrap-around balcony, and EV charging bay."
  },
  {
    id: 7,
    title: "Jubilee Hills Grand Estate",
    location: "Road No. 36, Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    type: "Villa",
    price: 165000000, // ₹16.5 Cr
    bedrooms: 6,
    bathrooms: 7,
    sqft: 7200,
    badge: "Prime Location",
    category: "buy",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000&auto=format&fit=crop&q=80",
    description: "Lavish contemporary mansion perched on rocky ridges with indoor elevator, home theater, and temperature-controlled pool."
  },
  {
    id: 8,
    title: "Koregaon Park Sky Residence",
    location: "Koregaon Park, Pune",
    city: "Pune",
    type: "Penthouse",
    price: 47500000, // ₹4.75 Cr
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3400,
    badge: "Terrace Garden",
    category: "buy",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&auto=format&fit=crop&q=80",
    description: "Lush banyan canopy views with private rooftop gazebos, imported German kitchen fittings, and 24/7 valet service."
  },
  {
    id: 9,
    title: "Vasant Vihar Embassy Enclave",
    location: "Vasant Vihar, South Delhi",
    city: "Delhi NCR",
    type: "House",
    price: 195000000, // ₹19.5 Cr
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5800,
    badge: "Ultra Luxury",
    category: "buy",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000&auto=format&fit=crop&q=80",
    description: "Architectural masterpiece in Delhi's elite diplomatic enclave with private basement lounge and manicured lawns."
  },
  {
    id: 10,
    title: "Assagao Forest Sanctuary Villa",
    location: "Assagao, North Goa",
    city: "Goa",
    type: "Villa",
    price: 58000000, // ₹5.8 Cr
    bedrooms: 3,
    bathrooms: 4,
    sqft: 3300,
    badge: "Eco Luxury",
    category: "buy",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000&auto=format&fit=crop&q=80",
    description: "Surrounded by heritage teakwood trees in trendy Assagao. Features open courtyard showers and private plunge pool."
  },
  {
    id: 11,
    title: "Bandra Kurla Waterfront Condo",
    location: "BKC Complex, Mumbai",
    city: "Mumbai",
    type: "Apartment",
    price: 78000000, // ₹7.8 Cr
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2150,
    badge: "Corporate Hub",
    category: "buy",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&auto=format&fit=crop&q=80",
    description: "Right in the heart of Mumbai's financial nerve center. Smart home automation, sky gym, and concierge services."
  },
  {
    id: 12,
    title: "Financial District Highline Tower",
    location: "Gachibowli, Hyderabad",
    city: "Hyderabad",
    type: "Apartment",
    price: 36000000, // ₹3.6 Cr
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2750,
    badge: "High Rise",
    category: "buy",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1000&auto=format&fit=crop&q=80",
    description: "45th-floor sunrise residence overlooking Hyderabad's tech corridor. Features 3-tier clubhouse and tennis courts."
  }
];

/**
 * Format price in Indian Rupee (INR ₹) standard format (Lakhs / Crores)
 * @param {number} price
 * @returns {string}
 */
function formatPrice(price) {
  if (isNaN(price)) return '₹ 0';

  if (price >= 10000000) {
    const cr = price / 10000000;
    const formatted = cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2).replace(/\.?0+$/, '');
    return '₹ ' + formatted + ' Cr';
  } else if (price >= 100000) {
    const lakh = price / 100000;
    const formatted = lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(2).replace(/\.?0+$/, '');
    return '₹ ' + formatted + ' Lakh';
  }
  
  return '₹ ' + price.toLocaleString('en-IN');
}

/**
 * Format price in full Indian numbering format
 * e.g. ₹ 1,85,00,000
 * @param {number} price
 * @returns {string}
 */
function formatFullINR(price) {
  return '₹ ' + price.toLocaleString('en-IN');
}
