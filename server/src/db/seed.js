import bcrypt from 'bcryptjs';
import { pathToFileURL } from 'node:url';
import { query, closeDb } from './pool.js';
import { env } from '../config/env.js';

const CITIES = [
  ['Bangalore', 'Karnataka', 'bangalore'],
  ['Chennai', 'Tamil Nadu', 'chennai'],
  ['Mumbai', 'Maharashtra', 'mumbai'],
  ['Hyderabad', 'Telangana', 'hyderabad'],
  ['Delhi NCR', 'Delhi / NCR', 'delhi-ncr'],
  ['Pune', 'Maharashtra', 'pune'],
  ['Ahmedabad', 'Gujarat', 'ahmedabad'],
  ['Kolkata', 'West Bengal', 'kolkata'],
  ['Coimbatore', 'Tamil Nadu', 'coimbatore'],
  ['Visakhapatnam', 'Andhra Pradesh', 'visakhapatnam'],
  ['Lucknow', 'Uttar Pradesh', 'lucknow'],
  ['Indore', 'Madhya Pradesh', 'indore'],
  ['Bhubaneswar', 'Odisha', 'bhubaneswar'],
];

const TEMPLES = [
  ['Kashi (Varanasi)', 'Uttar Pradesh', 'kashi', 'Moksha Kshetra', 'Sacred ancestral rites, Rudrabhishek sankalp, Pinda Daan, and Ganga Aarti offerings.', ['Kashi Pinda Daan', 'Maha Rudrabhishek', 'Pitru Shanti', 'Ganga Aarti Sankalp'], 4500, '/images/temple-sanctum.jpg', 'Daily slots · Advance 48 hrs'],
  ['Rameswaram', 'Tamil Nadu', 'rameswaram', 'Jyotirlinga & Theertham', 'Guided Agni Theertham snanam, Sethu Madhava rituals, Thila Homam, and ancestral ceremonies.', ['Thila Homam', 'Nagaprathishta', 'Agni Theertham Shraddham'], 5200, '/images/temple-sanctum.jpg', 'Daily · Onsite & Proxy'],
  ['Trimbakeshwar', 'Maharashtra', 'trimbakeshwar', 'Jyotirlinga Kshetra', 'Authorized priests for Narayan Nagbali, Tripindi Shraddha, and Kaal Sarp Dosha Nivaran.', ['Narayan Nagbali (3 Days)', 'Tripindi Shraddha', 'Kaal Sarp Shanti'], 7500, '/images/service-homam.jpg', 'Scheduled Muhurtham Dates'],
  ['Gokarna', 'Karnataka', 'gokarna', 'Coastal Sanctum', 'Coastal ancestral rites, Atma Linga abhishekam coordination, and peaceful Tarpanam.', ['Hiranya Shraddham', 'Pitru Paksha Tarpanam', 'Rudrabhishek'], 4800, '/images/temple-sanctum.jpg', 'Daily · Bilingual Support'],
  ['Haridwar & Prayagraj', 'Uttarakhand / UP', 'haridwar', 'Sacred Sangam', 'Assisted Asthi Visarjan, Sangam snanam, Shanti Path, and family Sankalp ceremonies.', ['Asthi Visarjan', 'Sangam Sankalp', 'Satyanarayan Katha'], 4200, '/images/service-homam.jpg', 'Daily · Dedicated Coordinator'],
  ['Srirangapatna', 'Karnataka', 'srirangapatna', 'Kaveri Teera', 'Traditional South Indian ancestral ceremonies, Narayana Bali, and Vastu pariharams.', ['Kaveri Thila Homam', 'Shraddha & Devasam', 'Sarpa Dosha Pariharam'], 3900, '/images/service-grihapravesh.jpg', 'Daily · Kannada, Tamil, Telugu'],
];

const LANGUAGES = [
  ['Hindi', 'hi'], ['Tamil', 'ta'], ['Telugu', 'te'], ['Kannada', 'kn'], ['Marathi', 'mr'],
  ['Gujarati', 'gu'], ['Bengali', 'bn'], ['Malayalam', 'ml'], ['Odia', 'or'], ['English', 'en'],
];

const CATEGORIES = [
  ['griha-pravesh', 'Griha Pravesh', 'Griha Pravesh', 'Housewarming & Vastu purification', 1],
  ['satyanarayan-pooja', 'Satyanarayan Pooja', 'Satyanarayan', 'Gratitude, harmony & abundance', 2],
  ['ganesh-pooja', 'Ganesh Pooja', 'Ganesh Pooja', 'Auspicious beginnings & clarity', 3],
  ['lakshmi-pooja', 'Lakshmi Pooja', 'Lakshmi Pooja', 'Prosperity for home & business', 4],
  ['marriage-ceremonies', 'Marriage Ceremonies', 'Marriage', 'Sacred Vedic Vivah traditions', 5],
  ['engagement-ceremonies', 'Engagement Ceremonies', 'Engagement', 'Sagai, Nischitartham & Sakharpuda', 6],
  ['baby-shower', 'Baby Shower', 'Baby Shower', 'Seemantham & Godh Bharai', 7],
  ['namakaran', 'Namakaran', 'Namakaran', 'Sacred infant naming samskara', 8],
  ['homam-havan', 'Homam and Havan', 'Homam & Havan', 'Agni rituals for protection & peace', 9],
  ['japam-kathas', 'Japam and Kathas', 'Japam & Kathas', 'Chanting, recitations & spiritual peace', 10],
  ['pitru-dosha', 'Pitru Dosha Pooja', 'Pitru Dosha', 'Ancestral harmony & remedies', 11],
  ['shraddha-ceremonies', 'Shraddha Ceremonies', 'Shraddha', 'Annual rites, Tarpanam & Barsi', 12],
  ['upanayanam', 'Upanayanam', 'Upanayanam', 'Sacred thread initiation ceremony', 13],
  ['other-vedic', 'Other Vedic Ceremonies', 'Other Vedic', 'Bhoomi Pooja, Office Opening & more', 14],
];

const CORE_SERVICES = [
  {
    cat: 'griha-pravesh', slug: 'griha-pravesh-vastu-shanti', name: 'Griha Pravesh & Vastu Shanti Pooja',
    sanskrit: 'गृह प्रवेश एवं वास्तु शांति', short: 'Complete housewarming with Dwar Pooja, Kalash Sthapana, Navagraha & Vastu Homam.',
    desc: 'Harmonizes the five elements within your newly purchased, built, or renovated residence according to your family sampradaya and language.',
    price: 5100, samagri: 2400, dur: '3 – 4 hours', priests: 2, popular: true, featured: true,
    img: '/images/service-grihapravesh.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'satyanarayan-pooja', slug: 'satyanarayan-vrat-pooja-katha', name: 'Sri Satyanarayan Pooja & Katha',
    sanskrit: 'सत्यनारायण व्रत पूजा', short: 'Lord Vishnu worship and five-chapter sacred Katha for gratitude and harmony.',
    desc: 'Ideal for Purnima, anniversaries, new homes, career milestones, or annual family thanksgiving with clear language narration.',
    price: 3100, samagri: 1500, dur: '2 – 2.5 hours', priests: 1, popular: true, featured: true,
    img: '/images/service-satyanarayan.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'homam-havan', slug: 'maha-ganapathi-homam', name: 'Maha Ganapathi Homam',
    sanskrit: 'महा गणपति होमम्', short: 'Sacred Agni ritual dedicated to Lord Ganesha to remove obstacles before new ventures.',
    desc: 'Rigvedic fire ritual performed with ashtadravya, modak, durva grass, coconut, and pure cow ghee oblations.',
    price: 4500, samagri: 2200, dur: '2 hours', priests: 1, popular: true, featured: true,
    img: '/images/service-homam.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'lakshmi-pooja', slug: 'mahalakshmi-kubera-pooja', name: 'Maha Lakshmi & Kubera Pooja',
    sanskrit: 'महालक्ष्मी कुबेर पूजन', short: 'Invoke enduring abundance, financial harmony, and graceful prosperity.',
    desc: 'Combining Shri Suktam recitation with Lakshmi-Kubera archana for Diwali, Akshaya Tritiya, and new business beginnings.',
    price: 3800, samagri: 1800, dur: '2 hours', priests: 1, popular: true, featured: true,
    img: '/images/service-samagri.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'marriage-ceremonies', slug: 'traditional-vedic-marriage-ceremony', name: 'Traditional Vedic Marriage (Vivah)',
    sanskrit: 'वैदिक विवाह संस्कार', short: 'Complete wedding rituals — Kanyadaan, Mangalya Dharana, Saptapadi & vows.',
    desc: 'Coordinated across regional traditions with poetic English and regional explanation of every vow for both families.',
    price: null, samagri: 6500, dur: '4 – 6 hours', priests: 2, popular: false, featured: true,
    img: '/images/service-wedding.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'ganesh-pooja', slug: 'ganesh-pooja-new-beginnings', name: 'Ganesh Pooja & Atharvashirsha Path',
    sanskrit: 'श्री गणेश पूजन', short: 'Serene worship of Lord Vighnaharta with sacred Atharvashirsha chanting.',
    desc: 'Ideal for Ganesh Chaturthi, new vehicles, exams, renovations, or Sankashti observances.',
    price: 2500, samagri: 1100, dur: '1.5 hours', priests: 1, popular: false, featured: false,
    img: '/images/service-satyanarayan.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'namakaran', slug: 'namakaran-naming-ceremony', name: 'Namakaran (Naming Ceremony)',
    sanskrit: 'नामकरण संस्कार', short: 'Auspicious Vedic baby naming ritual with Nakshatra syllables and cradle blessing.',
    desc: 'Performed with sacred Sanskrit blessings, aligning the infant birth star syllables and conducting the cradle ceremony.',
    price: 3500, samagri: 1400, dur: '1.5 – 2 hours', priests: 1, popular: true, featured: false,
    img: '/images/service-satyanarayan.jpg', fallback: '/images/hero-luxury.jpg',
  },
  {
    cat: 'japam-kathas', slug: 'maha-rudrabhishek-pooja', name: 'Maha Rudrabhishek Pooja',
    sanskrit: 'रुद्राभिषेक पूजन', short: 'Deeply meditative Shiva abhishekam accompanied by Sri Rudram and Chamakam.',
    desc: 'Revered offering of sacred water, milk, honey, panchamrit, and bilva leaves to the Shiva Lingam.',
    price: 4200, samagri: 1800, dur: '2 hours', priests: 1, popular: false, featured: false,
    img: '/images/temple-sanctum.jpg', fallback: '/images/service-homam.jpg',
  },
];

export async function runSeed() {
  console.log('Seeding Vedantara PostgreSQL database...');

  // Admin account
  const passwordHash = await bcrypt.hash(env.seedAdminPassword, 12);
  const adminUser = await query(
    `INSERT INTO users (email, password_hash, role, full_name, phone)
     VALUES ($1, $2, 'admin', 'Vedantara Chief Administrator', '+91 00000 00000')
     ON CONFLICT (email) DO UPDATE SET role = 'admin'
     RETURNING id`,
    [env.seedAdminEmail, passwordHash]
  );
  await query(
    `INSERT INTO admins (user_id, department)
     VALUES ($1, 'Operations & Scholars')
     ON CONFLICT (user_id) DO NOTHING`,
    [adminUser.rows[0].id]
  );

  // Locations
  for (const [city, state, slug] of CITIES) {
    await query(
      `INSERT INTO locations (city_name, state_name, slug, is_temple_destination)
       VALUES ($1, $2, $3, FALSE)
       ON CONFLICT (slug) DO NOTHING`,
      [city, state, slug]
    );
  }
  for (const [name, state, slug, tag, desc, poojas, price, img, note] of TEMPLES) {
    await query(
      `INSERT INTO locations (city_name, state_name, slug, is_temple_destination, temple_tag, temple_description, temple_poojas, starting_price, image_url, availability_note)
       VALUES ($1, $2, $3, TRUE, $4, $5, $6::jsonb, $7, $8, $9)
       ON CONFLICT (slug) DO NOTHING`,
      [name, state, slug, tag, desc, JSON.stringify(poojas), price, img, note]
    );
  }

  // Languages
  for (const [name, code] of LANGUAGES) {
    await query(
      `INSERT INTO languages (name, code) VALUES ($1, $2) ON CONFLICT (code) DO NOTHING`,
      [name, code]
    );
  }

  // Categories
  for (const [slug, name, shortName, desc, order] of CATEGORIES) {
    await query(
      `INSERT INTO service_categories (slug, name, short_name, description, sort_order)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO NOTHING`,
      [slug, name, shortName, desc, order]
    );
  }

  // Samagri Materials
  const materials = [
    ['Complete Griha Pravesh Kit', '42+ pure Vedic essentials', 'A2 cow ghee, copper kalash option, samidha, navadhanya, silks & herbs', 2400],
    ['Satyanarayan & Vrat Box', '26 curated essentials', 'Pure kumkum, sandalwood, camphor, akshata, wicks & panchamrit basics', 1500],
    ['Homam & Havan Reserve Pack', '34 authentic fire-ritual items', 'Low-smoke sacred samidha wood, dry coconut, havan herbs & pure ghee', 2200],
  ];
  for (const [name, label, desc, price] of materials) {
    await query(
      `INSERT INTO pooja_materials (name, item_count_label, description, price)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (name) DO NOTHING`,
      [name, label, desc, price]
    );
  }

  // Pandits
  const pandits = [
    ['acharya-subramanian', 'Vidwan R. Subramanian Shastri', 'Senior Krishna Yajurveda Purohit', 26, 'Sringeri & Kanchi Pathashala Tradition', 'Bangalore', ['Griha Pravesh', 'Ganapathi Homam', 'Upanayanam', 'Marriage'], 4.9, '1,800+', '/images/pandit-1.jpg', null],
    ['acharya-sharma', 'Acharya Devendra Prasad Sharma', 'Jyotish & Karmakand Scholar', 19, 'Kashi Vidyapeeth Graduate', 'Mumbai', ['Satyanarayan Katha', 'Lakshmi Kubera', 'Rudrabhishek', 'Vastu Shanti'], 4.9, '1,420+', '/images/pandit-2.jpg', null],
    ['guruji-kulkarni', 'Vedmurti Mahesh Kulkarni Guruji', 'Rigveda & Vivah Sanskar Specialist', 22, 'Pune & Nashik Heritage Lineage', 'Pune', ['Marriage Ceremonies', 'Griha Pravesh', 'Namakaran', 'Shraddha'], 5.0, '1,650+', null, 'MK'],
  ];
  for (const p of pandits) {
    await query(
      `INSERT INTO pandits (slug, name, title, experience_years, lineage, city, specialties, rating_avg, ceremonies_label, image_url, initials)
       VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8,$9,$10,$11)
       ON CONFLICT (slug) DO NOTHING`,
      [p[0], p[1], p[2], p[3], p[4], p[5], JSON.stringify(p[6]), p[7], p[8], p[9], p[10]]
    );
  }

  // Services
  const catRows = await query('SELECT id, slug FROM service_categories');
  const catMap = Object.fromEntries(catRows.rows.map((r) => [r.slug, r.id]));

  for (const s of CORE_SERVICES) {
    await query(
      `INSERT INTO services (category_id, slug, name, sanskrit_tag, short_desc, description, base_price, samagri_price, duration, priests_count, is_enquiry_only, is_popular, is_featured, image_url, fallback_image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       ON CONFLICT (slug) DO NOTHING`,
      [catMap[s.cat], s.slug, s.name, s.sanskrit, s.short, s.desc, s.price, s.samagri, s.dur, s.priests, s.price === null, s.popular, s.featured, s.img, s.fallback]
    );
  }

  // Reviews (only seed if empty)
  const revCount = await query('SELECT COUNT(*)::int AS total FROM reviews');
  if (revCount.rows[0].total === 0) {
    const reviews = [
      ['Ananya & Siddharth Iyer', 'Bangalore', 'Griha Pravesh & Vastu Shanti', 5, 'Subramanian Shastri arrived twenty minutes early with every single samagri item neatly packed and explained every Sanskrit verse calmly.'],
      ['Meera Deshmukh', 'Pune', 'Traditional Vedic Marriage', 5, 'Our wedding blended Maharashtrian and North Indian families seamlessly with heartfelt narration of the Saptapadi.'],
      ['Rajeshwar Rao', 'Hyderabad', 'Kashi Ancestral Rite (E-Pooja)', 5, 'The coordinator handled Kashi Sankalp over HD video with immense sensitivity, and the sacred prasad box arrived safely.'],
    ];
    for (const [name, city, svc, rating, quote] of reviews) {
      await query(
        `INSERT INTO reviews (reviewer_name, city, service_label, rating, quote, is_approved)
         VALUES ($1,$2,$3,$4,$5,TRUE)`,
        [name, city, svc, rating, quote]
      );
    }
  }

  console.log(`Seed completed successfully. Admin login: ${env.seedAdminEmail}`);
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  runSeed()
    .then(() => closeDb())
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('Seed failed:', err.message);
      process.exit(1);
    });
}
