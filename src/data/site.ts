export type Lang = 'el' | 'en';

export const pages = ['home', 'apartments', 'area', 'host', 'contact'] as const;
export type PageName = (typeof pages)[number];

export function link(lang: Lang, page: PageName) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${lang === 'en' ? 'en/' : ''}${page === 'home' ? '' : `${page}/`}`;
}

// Set to true once the owners approve the site.
export const indexable = false;

export const lasari = {
  name: 'LASARI comfort living',
  phone: '+30 690 690 9851',
  tel: '+306906909851',
  email: 'info@lasari.gr',
  booking: 'https://lasaricomfortliving.reserve-online.net/',
  gallery: {
    el: 'https://lasari.gr/gallery/',
    en: 'https://lasari.gr/en/gallery-en/',
  },
  instagram: 'https://www.instagram.com/lasari.gr',
  facebook: 'https://www.facebook.com/share/21MdA9nszo9SnnvL/',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=40.6459101,22.9291266',
  position: { lat: 40.6459101, lon: 22.9291266 },
};

export const host = {
  handle: '@o_saris',
  instagram: 'https://www.instagram.com/o_saris/',
};

// `side` says where the label sits next to its drawing.
export const places = [
  {
    lat: 40.64444,
    lon: 22.92944,
    side: 'right',
    name: { el: 'Σιδηροδρομικός Σταθμός', en: 'Railway station' },
  },
  {
    lat: 40.63238,
    lon: 22.94094,
    side: 'above',
    name: { el: 'Πλατεία Αριστοτέλους', en: 'Aristotelous Square' },
  },
  {
    lat: 40.63278,
    lon: 22.94694,
    side: 'right',
    name: { el: 'Αγία Σοφία', en: 'Hagia Sophia' },
  },
  {
    lat: 40.6264,
    lon: 22.9483,
    side: 'right',
    name: { el: 'Λευκός Πύργος', en: 'White Tower' },
  },
] as const;

const el = {
  title: 'LASARI comfort living | Διαμερίσματα στη Θεσσαλονίκη',
  description:
    'Νεόδμητα στούντιο και διαμερίσματα 35, 45 και 65 τ.μ. πίσω από τον Σιδηροδρομικό Σταθμό Θεσσαλονίκης, με πρόσβαση χωρίς κλειδί όλο το 24ωρο.',
  skip: 'Μετάβαση στο περιεχόμενο',
  nav: {
    apartments: 'Διαμερίσματα',
    area: 'Περιοχή',
    host: 'Ο ιδιοκτήτης',
    contact: 'Επικοινωνία',
  },
  book: 'Κράτηση',
  headline: 'Διαμερίσματα στη Θεσσαλονίκη που ανοίγουν χωρίς κλειδί',
  lead: 'Νεόδμητα, ήσυχα και πίσω από τον Σιδηροδρομικό Σταθμό. Μπαίνετε μόνοι σας, όποια ώρα κι αν φτάσετε.',
  photos: 'Δείτε φωτογραφίες',
  arrive: 'Τι ώρα φτάνετε;',
  notes: {
    night: 'Δεν ξυπνάτε κανέναν. Η πόρτα ανοίγει χωρίς κλειδί.',
    early:
      'Το check-in ξεκινά συνήθως στις 15:00. Αν έρθετε νωρίτερα, ρωτήστε μας.',
    ready: 'Το διαμέρισμα είναι έτοιμο. Η πόρτα ανοίγει χωρίς κλειδί.',
  },
  upTo: 'Έως',
  guests: 'άτομα',
  unit: 'τ.μ.',
  plan: 'Σχέδιο κάτοψης',
  scale:
    'Τα τρία σχέδια έχουν την ίδια κλίμακα ως προς το εμβαδόν. Η διαρρύθμιση είναι ενδεικτική.',
  rooms: [
    ['Στούντιο', 'Καθιστικό και ύπνος σε έναν ενιαίο χώρο με μεγάλα παράθυρα.'],
    [
      'Ένα υπνοδωμάτιο',
      'Ξεχωριστό υπνοδωμάτιο και ευρύχωρο, φωτεινό καθιστικό.',
    ],
    [
      'Δύο υπνοδωμάτια',
      'Για οικογένειες και παρέες, με καθιστικό και τραπεζαρία.',
    ],
  ],
  insideTitle: 'Σε κάθε διαμέρισμα',
  inside: [
    [
      'Ύπνος',
      [
        'Σύστημα ύπνου Coco-Mat',
        'Καναπές-κρεβάτι',
        'Κουρτίνες συσκότισης',
        'Κλιματισμός',
      ],
    ],
    [
      'Καθημερινότητα',
      [
        'Πλήρως εξοπλισμένη κουζίνα',
        'Πλυντήριο και στεγνωτήριο',
        'Γραφείο εργασίας',
        'Wi-Fi και Smart TV',
      ],
    ],
    [
      'Στο κτίριο',
      [
        'Πρόσβαση χωρίς κλειδί',
        'Συναγερμός και πυρασφάλεια',
        'Γυμναστήριο για όλους τους ενοίκους',
        'Ανελκυστήρας',
      ],
    ],
  ],
  cleaning: 'Καθαρισμός κατόπιν αιτήματος σε όλα τα διαμερίσματα.',
  areaTitle: 'Πίσω από τον σταθμό, κοντά στο κέντρο',
  area: [
    [
      'Με τρένο ή μετρό',
      'Ο Σιδηροδρομικός Σταθμός και η στάση του μετρό είναι δίπλα στη γειτονιά.',
    ],
    [
      'Από το αεροδρόμιο',
      'Υπάρχει στάση με λεωφορείο που συνδέει την περιοχή με το αεροδρόμιο.',
    ],
    [
      'Στην πόλη',
      'Λαδάδικα, παραλία και πανεπιστήμια με τα πόδια, λεωφορείο, μετρό ή ταξί.',
    ],
  ],
  map: 'Χάρτης με τις αποστάσεις από το LASARI σε ευθεία γραμμή',
  mapNote:
    'Αποστάσεις σε ευθεία γραμμή. Ο βορράς είναι πάνω και η ακτή απλοποιημένη.',
  sea: 'Θερμαϊκός',
  km: 'χλμ.',
  contactTitle: 'Κράτηση και επικοινωνία',
  facts: {
    where: 'Διεύθυνση',
    phone: 'Τηλέφωνο',
    email: 'E-mail',
    times: 'Ώρες',
    pets: 'Κατοικίδια',
  },
  address: ['Δ. Μαργαροπούλου 22Α', '546 29 Θεσσαλονίκη'],
  times: ['Check-in από τις 15:00', 'Check-out έως τις 12:00'],
  pets: 'Δεν επιτρέπονται',
  bookLong: 'Δείτε διαθεσιμότητα',
  directions: 'Οδηγίες',
  unofficial: 'Ανεπίσημη πρόταση σχεδιασμού. Η επίσημη σελίδα είναι το',
  made: 'Φτιαγμένο από τον',
  descriptions: {
    apartments:
      'Στούντιο 35 τ.μ. και διαμερίσματα 45 και 65 τ.μ. στη Θεσσαλονίκη: κατόψεις, άτομα και παροχές.',
    area: 'Πού βρίσκεται το LASARI: πίσω από τον Σιδηροδρομικό Σταθμό Θεσσαλονίκης, με μετρό και λεωφορεία κοντά.',
    host: 'Ο άνθρωπος πίσω από το LASARI comfort living στη Θεσσαλονίκη.',
    contact:
      'Κράτηση, τηλέφωνο, e-mail, διεύθυνση και ώρες check-in για το LASARI comfort living.',
  },
  moreLabel: 'Περισσότερα',
  more: [
    ['apartments', 'Τα διαμερίσματα', 'Οι τρεις τύποι και ό,τι θα βρείτε μέσα'],
    ['area', 'Η περιοχή', 'Σταθμός, μετρό και αποστάσεις'],
    ['host', 'Ο ιδιοκτήτης', 'Ο άνθρωπος πίσω από το LASARI'],
  ] as [PageName, string, string][],
  apartmentsTitle: 'Τρεις τύποι, από 35 έως 65 τ.μ.',
  apartmentsLead:
    'Όλα είναι νεόδμητα, με δική τους κουζίνα και είσοδο χωρίς κλειδί.',
  details: [
    'Έχει κρεβάτι Coco-Mat και καναπέ-κρεβάτι.',
    'Ο καναπές στο καθιστικό γίνεται κρεβάτι.',
    'Ο καναπές στο καθιστικό γίνεται κρεβάτι και το ντους είναι walk-in.',
  ],
  hostTitle: 'Ο άνθρωπος πίσω από το LASARI',
  host: [
    'Το LASARI έχει έναν σκοπό: μια άνετη και χαλαρή διαμονή σε ένα νεόδμητο κτίριο, με οικολογικές μεθόδους που μειώνουν το περιβαλλοντικό αποτύπωμα.',
    'Η πόρτα ανοίγει χωρίς κλειδί, αλλά πίσω της υπάρχει άνθρωπος. Θα βρείτε τον ιδιοκτήτη στο Instagram.',
  ],
};

const en: typeof el = {
  title: 'LASARI comfort living | Apartments in Thessaloniki',
  description:
    'Newly built studios and apartments of 35, 45 and 65 m² behind Thessaloniki railway station, with keyless access around the clock.',
  skip: 'Skip to content',
  nav: {
    apartments: 'Apartments',
    area: 'Area',
    host: 'The owner',
    contact: 'Contact',
  },
  book: 'Book',
  headline: 'Apartments in Thessaloniki that open without a key',
  lead: 'Newly built, quiet and just behind the railway station. You let yourself in, whatever time you arrive.',
  photos: 'See photos',
  arrive: 'What time do you arrive?',
  notes: {
    night: 'Nobody to wake up. The door opens without a key.',
    early: 'Check-in usually starts at 15:00. If you’ll be earlier, ask us.',
    ready: 'Your apartment is ready. The door opens without a key.',
  },
  upTo: 'Up to',
  guests: 'guests',
  unit: 'm²',
  plan: 'Floor plan',
  scale:
    'All three drawings share one scale for floor area. The layouts are illustrative.',
  rooms: [
    ['Studio', 'Living and sleeping in one open space with large windows.'],
    ['One bedroom', 'A separate bedroom and a roomy, bright living room.'],
    [
      'Two bedrooms',
      'For families and friends, with a living and dining area.',
    ],
  ],
  insideTitle: 'In every apartment',
  inside: [
    [
      'Sleep',
      [
        'Coco-Mat sleep system',
        'Sofa bed',
        'Blackout curtains',
        'Air conditioning',
      ],
    ],
    [
      'Everyday',
      [
        'Fully equipped kitchen',
        'Washing machine and dryer',
        'Work desk',
        'Wi-Fi and smart TV',
      ],
    ],
    [
      'In the building',
      [
        'Keyless access',
        'Alarm and fire safety systems',
        'Gym for all guests',
        'Lift',
      ],
    ],
  ],
  cleaning: 'Cleaning on request in all apartments.',
  areaTitle: 'Behind the station, close to the centre',
  area: [
    [
      'By train or metro',
      'The railway station and its metro stop are right next to the neighbourhood.',
    ],
    [
      'From the airport',
      'A nearby bus stop connects the area with the airport.',
    ],
    [
      'Around the city',
      'Ladadika, the seafront and the universities on foot, by bus, metro or taxi.',
    ],
  ],
  map: 'Map of straight-line distances from LASARI',
  mapNote: 'Straight-line distances. North is up, and the coast is simplified.',
  sea: 'Thermaic Gulf',
  km: 'km',
  contactTitle: 'Booking and contact',
  facts: {
    where: 'Address',
    phone: 'Phone',
    email: 'Email',
    times: 'Times',
    pets: 'Pets',
  },
  address: ['22A D. Margaropoulou St', '546 29 Thessaloniki'],
  times: ['Check-in from 15:00', 'Check-out by 12:00'],
  pets: 'Not allowed',
  bookLong: 'Check availability',
  directions: 'Directions',
  unofficial: 'Unofficial design proposal. The official site is',
  made: 'Made by',
  descriptions: {
    apartments:
      'A 35 m² studio and apartments of 45 and 65 m² in Thessaloniki: floor plans, guests and amenities.',
    area: 'Where LASARI is: behind Thessaloniki railway station, with the metro and buses nearby.',
    host: 'The person behind LASARI comfort living in Thessaloniki.',
    contact:
      'Booking, phone, email, address and check-in times for LASARI comfort living.',
  },
  moreLabel: 'More',
  more: [
    [
      'apartments',
      'The apartments',
      'The three types and what you’ll find inside',
    ],
    ['area', 'The area', 'Station, metro and distances'],
    ['host', 'The owner', 'The person behind LASARI'],
  ],
  apartmentsTitle: 'Three types, from 35 to 65 m²',
  apartmentsLead: 'All newly built, with their own kitchen and keyless entry.',
  details: [
    'It has a Coco-Mat bed and a sofa bed.',
    'The living room sofa turns into a bed.',
    'The living room sofa turns into a bed, and the shower is walk-in.',
  ],
  hostTitle: 'The person behind LASARI',
  host: [
    'LASARI has one purpose: a comfortable, relaxing stay in a newly built place, using ecological methods that reduce its environmental impact.',
    'The door opens without a key, but there is a person behind it. You’ll find the owner on Instagram.',
  ],
};

export const copy: Record<Lang, typeof el> = { el, en };
