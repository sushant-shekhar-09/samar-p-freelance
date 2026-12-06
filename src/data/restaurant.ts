export interface MenuItem {
  id: string;
  name: string;
  note?: string;
  signature?: boolean;
  price?: string; // Optional; leave undefined until verified prices are supplied
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: MenuItem[];
}

export interface RestaurantConfig {
  brand: {
    shortName: string;
    primaryTitle: string;
    secondaryTitle: string;
    fullName: string;
    tagline: string;
    supportingDescription: string;
  };
  navigation: {
    centerLinks: { label: string; href: string }[];
    rightLink: { label: string; href: string };
  };
  about: {
    heading: string;
    copy: string;
    secondaryCopy: string;
    image: string;
    imageAlt: string;
  };
  location: {
    heading: string;
    addressLines: string[];
    hoursNote: string;
    mapEmbedUrl: string | null;
    directionsUrl: string | null;
    placeholderNote: string;
  };
  contact: {
    heading: string;
    phoneDisplay: string | null;
    phoneHref: string | null;
    whatsappNumber: string | null;
    email: string | null;
    note: string;
  };
}

export const restaurantConfig: RestaurantConfig = {
  brand: {
    shortName: 'SAMAR',
    primaryTitle: 'SAMAR',
    secondaryTitle: 'PUNJABI',
    fullName: 'SAMAR PUNJABI',
    tagline: 'The Taste of Punjab.',
    supportingDescription: 'Authentic Chaap & Punjabi Delights',
  },
  navigation: {
    centerLinks: [
      { label: 'HOME', href: '#home' },
      { label: 'MENU', href: '#menu' },
      { label: 'ABOUT', href: '#about' },
      { label: 'LOCATION', href: '#location' },
    ],
    rightLink: { label: 'CONTACT', href: '#contact' },
  },
  about: {
    heading: 'A LITTLE ABOUT SAMAR',
    copy: 'Bringing the flavours of Punjab to your table, with chaap at the heart of our menu.',
    secondaryCopy:
      'From smoky tandoori marinades to slow-simmered gravies and blistered breads straight from the clay oven, every plate is prepared with care and restraint.',
    image: '/images/about-punjabi.jpg',
    imageAlt: 'Traditional Punjabi spread of tandoori platters, curries, and fresh naan',
  },
  location: {
    heading: 'FIND US',
    addressLines: [
      'Address to be confirmed',
      'Update in src/data/restaurant.ts',
    ],
    hoursNote: 'Dining & takeaway hours to be updated upon launch.',
    mapEmbedUrl: null,
    directionsUrl: null,
    placeholderNote: 'Map embed and directions link will appear once a verified location is configured.',
  },
  contact: {
    heading: 'GET IN TOUCH',
    phoneDisplay: null,
    phoneHref: null,
    whatsappNumber: null,
    email: null,
    note: 'Verified phone number and WhatsApp contact can be configured in src/data/restaurant.ts.',
  },
};

export const menuSectionMeta = {
  heading: 'OUR MENU',
  supportingText: 'Punjabi favourites, made to be savoured.',
};

export const menuCategories: MenuCategory[] = [
  {
    id: 'chaap',
    label: 'Chaap',
    subtitle: 'Our signature house speciality — marinated soya chaap charred over live embers.',
    image: '/images/menu-chaap.jpg',
    imageAlt: 'Tandoori and creamy malai soya chaap served with mint chutney and onion rings',
    items: [
      {
        id: 'malai-chaap',
        name: 'Malai Chaap',
        note: 'Creamy cashew, cardamom, and white pepper marinade',
        signature: true,
      },
      {
        id: 'afghani-chaap',
        name: 'Afghani Chaap',
        note: 'Velvety yoghurt and gentle herb glaze, lightly charred',
      },
      {
        id: 'tandoori-chaap',
        name: 'Tandoori Chaap',
        note: 'Classic spiced red marinade roasted in the clay tandoor',
        signature: true,
      },
      {
        id: 'masala-chaap',
        name: 'Masala Chaap',
        note: 'Tossed in aromatic Punjabi onion-tomato masala',
      },
      {
        id: 'achari-chaap',
        name: 'Achari Chaap',
        note: 'Tangy pickled spice blend with mustard and fennel',
      },
    ],
  },
  {
    id: 'paneer',
    label: 'Paneer Specialities',
    subtitle: 'Rich, slow-simmered North Indian classics crafted with fresh cottage cheese.',
    image: '/images/menu-paneer.jpg',
    imageAlt: 'Paneer Butter Masala served in a hammered copper kadai',
    items: [
      {
        id: 'paneer-butter-masala',
        name: 'Paneer Butter Masala',
        note: 'Silky tomato and butter gravy finished with fenugreek',
        signature: true,
      },
      {
        id: 'shahi-paneer',
        name: 'Shahi Paneer',
        note: 'Delicate cashew, saffron, and cream reduction',
      },
      {
        id: 'kadai-paneer',
        name: 'Kadai Paneer',
        note: 'Charred bell peppers, crushed coriander, and whole spices',
      },
    ],
  },
  {
    id: 'breads',
    label: 'Indian Breads',
    subtitle: 'Hand-stretched dough blistered to order on the inner walls of the tandoor.',
    image: '/images/menu-breads.jpg',
    imageAlt: 'Flaky lachha paratha and tandoori breads served with curry',
    items: [
      {
        id: 'butter-naan',
        name: 'Butter Naan',
        note: 'Leavened tandoori flatbread brushed with cultured butter',
        signature: true,
      },
      {
        id: 'plain-naan',
        name: 'Plain Naan',
        note: 'Soft, blistered classic tandoori naan',
      },
      {
        id: 'tandoori-roti',
        name: 'Tandoori Roti',
        note: 'Whole-wheat flatbread baked crisp over charcoal',
      },
      {
        id: 'lachha-paratha',
        name: 'Lachha Paratha',
        note: 'Multi-layered, flaky whole-wheat bread',
      },
    ],
  },
  {
    id: 'favourites',
    label: 'Other Punjabi Favourites',
    subtitle: 'Traditional accompaniments and comforting staples to complete the table.',
    image: '/images/about-punjabi.jpg',
    imageAlt: 'Punjabi dining spread with chutneys, skewers, and breads',
    items: [
      {
        id: 'dal-makhani',
        name: 'Dal Makhani',
        note: 'Slow-simmered black lentils finished with cream and butter',
        signature: true,
      },
      {
        id: 'jeera-rice',
        name: 'Jeera Rice',
        note: 'Aged basmati steamed with roasted cumin seeds',
      },
      {
        id: 'mint-chutney-lachha-pyaaz',
        name: 'Mint Chutney & Laccha Pyaaz',
        note: 'Fresh coriander-mint dip with spiced onion rings',
      },
    ],
  },
];
