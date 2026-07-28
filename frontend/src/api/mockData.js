export const MOCK_HORSES = [
  {
    id: 1,
    name: 'Sultan-e-Hind',
    breed_name: 'Marwari',
    gender: 'stallion',
    age_years: 5,
    height_hands: 15.2,
    location: 'Lahore',
    price: 2500000,
    negotiable: true,
    status: 'available',
    primary_image: 'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?auto=format&fit=crop&w=800&q=80',
    description: 'Sultan-e-Hind is a grand purebred Marwari stallion with signature inward-turning ears, exceptional endurance, and champion pedigree.'
  },
  {
    id: 2,
    name: 'Thunder Bolt',
    breed_name: 'Thoroughbred',
    gender: 'gelding',
    age_years: 3,
    height_hands: 16.1,
    location: 'Karachi',
    price: 3500000,
    negotiable: false,
    status: 'available',
    primary_image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80',
    description: 'Son of Epsom Derby winner. Lightning fast sprint acceleration and perfect conformation for race tracks.'
  },
  {
    id: 3,
    name: 'Shahzada',
    breed_name: 'Arabian',
    gender: 'stallion',
    age_years: 6,
    height_hands: 14.3,
    location: 'Islamabad',
    price: 4200000,
    negotiable: true,
    status: 'available',
    primary_image: 'https://images.unsplash.com/photo-1598974357801-cbca10065a71?auto=format&fit=crop&w=800&q=80',
    description: 'Imported lineage Arabian with dish-shaped head, high tail carriage, and legendary endurance.'
  },
  {
    id: 4,
    name: 'Rustom',
    breed_name: 'Marwari',
    gender: 'stallion',
    age_years: 7,
    height_hands: 15.4,
    location: 'Sahiwal',
    price: 3000000,
    negotiable: true,
    status: 'available',
    primary_image: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?auto=format&fit=crop&w=800&q=80',
    description: 'Multiple trophy winner in national tent pegging championships. Extremely fast on spearing runs.'
  },
  {
    id: 5,
    name: 'Duchess',
    breed_name: 'Friesian',
    gender: 'mare',
    age_years: 5,
    height_hands: 16.2,
    location: 'Islamabad',
    price: 5500000,
    negotiable: false,
    status: 'reserved',
    primary_image: 'https://images.unsplash.com/photo-1566251037378-5e04e3bec343?auto=format&fit=crop&w=800&q=80',
    description: 'Jet black Dutch Friesian mare with long wavy mane and high stepping trot action.'
  },
  {
    id: 6,
    name: 'Bijli',
    breed_name: 'Desi / Native',
    gender: 'mare',
    age_years: 4,
    height_hands: 14.2,
    location: 'Multan',
    price: 950000,
    negotiable: true,
    status: 'available',
    primary_image: 'https://images.unsplash.com/photo-1454179083322-198bb4daae41?auto=format&fit=crop&w=800&q=80',
    description: 'Calm, gentle, and sure-footed trail riding mare. Great for beginners and family pleasure riding.'
  }
]

export const MOCK_BREEDS = [
  {
    id: 1,
    name: 'Marwari',
    origin_country: 'Pakistan / India',
    known_for: 'Tent Pegging, Endurance, Inward-turning ears',
    description: 'Renowned for its distinctive inward-curving ears, bravery in battle, and smooth trot speed.',
    horse_count: 8
  },
  {
    id: 2,
    name: 'Thoroughbred',
    origin_country: 'United Kingdom',
    known_for: 'Derby Racing, Agility, Speed',
    description: 'Hot-blooded breed best known for horse racing and high performance equestrian sports.',
    horse_count: 5
  },
  {
    id: 3,
    name: 'Arabian',
    origin_country: 'Middle East',
    known_for: 'Endurance, High Tail Carriage, Stamina',
    description: 'One of the oldest horse breeds in the world, famous for intelligence and spirit.',
    horse_count: 4
  },
  {
    id: 4,
    name: 'Friesian',
    origin_country: 'Netherlands',
    known_for: 'Carriage Driving, Show, Jet Black Coat',
    description: 'Majestic carriage and dressage horses hailing from Friesland with flowing feathering.',
    horse_count: 3
  },
  {
    id: 5,
    name: 'Andalusian',
    origin_country: 'Spain',
    known_for: 'Classical Dressage, High School Riding',
    description: 'Pure Spanish Horse strongly built, compact yet elegant with long thick manes.',
    horse_count: 3
  },
  {
    id: 6,
    name: 'Quarter Horse',
    origin_country: 'USA',
    known_for: 'Sprinting, Polo, Working Cow Horse',
    description: 'American horse breed that excels at sprinting short distances and western riding.',
    horse_count: 4
  }
]

export const MOCK_CATEGORIES = [
  {
    id: 1,
    name: 'Tent Pegging Corner',
    slug: 'tent-pegging-corner',
    icon: '🏇',
    description: 'Spear technique, peg placement, club tournaments, and national equestrian event discussions.',
    topic_count: 14
  },
  {
    id: 2,
    name: 'Breeding & Pedigrees',
    slug: 'breeding-pedigrees',
    icon: '🧬',
    description: 'Bloodlines, stud services, foal care, and preserving purebred Marwari stock.',
    topic_count: 9
  },
  {
    id: 3,
    name: 'Veterinary & Care',
    slug: 'veterinary-care',
    icon: '⚕️',
    description: 'Equine nutrition, horseshoeing advice, disease prevention, and farrier tips.',
    topic_count: 18
  },
  {
    id: 4,
    name: 'Marketplace & Advice',
    slug: 'marketplace-advice',
    icon: '🛒',
    description: 'Buyer guidance, vetting checks, transport arrangements, and fair pricing discussions.',
    topic_count: 11
  }
]

export const MOCK_TOPICS = [
  {
    id: 1,
    title: 'Tips for training Marwari colts for Tent Pegging target runs?',
    author_username: 'tent_pegger_pro',
    created_at: '2026-07-20T10:30:00Z',
    comment_count: 8,
    views: 142,
    is_pinned: true,
    category_detail: { name: 'Tent Pegging Corner', icon: '🏇', slug: 'tent-pegging-corner' },
    content: 'What exercises do you recommend for getting young Marwari colts accustomed to the lance sound and galloping straight towards the peg target without shying away?',
    comments: [
      {
        id: 101,
        author_detail: { username: 'equestrian_king' },
        created_at: '2026-07-20T12:15:00Z',
        content: 'Start with slow canter passes beside dummy pegs before introducing the cardboard peg targets!'
      },
      {
        id: 102,
        author_detail: { username: 'babar_racer' },
        created_at: '2026-07-21T09:40:00Z',
        content: 'Consistency is key. Ensure your horse trusts your hand balance on the reins when lowering the spear.'
      }
    ]
  },
  {
    id: 2,
    title: 'Essential summer diet & hydration for performance horses',
    author_username: 'equestrian_king',
    created_at: '2026-07-18T14:20:00Z',
    comment_count: 5,
    views: 98,
    is_pinned: false,
    category_detail: { name: 'Veterinary & Care', icon: '⚕️', slug: 'veterinary-care' },
    content: 'During hot months in Punjab and Sindh, proper electrolytes and shade management prevent dehydration colics.',
    comments: [
      {
        id: 103,
        author_detail: { username: 'demo_user' },
        created_at: '2026-07-19T08:10:00Z',
        content: 'Adding electrolyte salts to evening bran mash works wonders for our stable horses.'
      }
    ]
  }
]
