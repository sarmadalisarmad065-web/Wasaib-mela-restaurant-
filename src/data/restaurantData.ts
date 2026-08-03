import { MenuItem, Deal, Review, FAQItem, GalleryItem, ContactInfo } from '../types';

import heroFeastImg from '../assets/images/hero_pakistani_feast_1785733057405.jpg';
import signatureMuttonKarahiImg from '../assets/images/signature_mutton_karahi_1785733077456.jpg';

export const HERO_IMAGE = heroFeastImg;
export const SIGNATURE_KARAHI_IMAGE = signatureMuttonKarahiImg;

export const CONTACT_DATA: ContactInfo = {
  name: "Wasaib Mela Restaurant",
  tagline: "Authentic Pakistani & Multani Culinary Heritage",
  address: "19 Kassi, Vehari Road",
  city: "Multan, Punjab, Pakistan",
  phonePrimary: "+92 61 4589200",
  phoneSecondary: "+92 300 8639200",
  whatsappNumber: "+923008639200",
  email: "info@wasaibmela.pk",
  businessHoursWeekdays: "12:00 PM – 01:00 AM (Mon – Thu)",
  businessHoursWeekend: "12:00 PM – 02:00 AM (Fri – Sun)",
  googleMapEmbedUrl: "https://maps.google.com/maps?q=19%20Kassi%20Vehari%20Road%20Multan&t=&z=15&ie=UTF8&iwloc=&output=embed",
  socials: {
    facebook: "https://facebook.com/wasaibmela",
    instagram: "https://instagram.com/wasaibmela",
    whatsapp: "https://wa.me/923008639200?text=Hello%20Wasaib%20Mela%20Restaurant,%20I%20would%20like%20to%20reserve%20a%20table%20or%20place%20an%20order.",
    youtube: "https://youtube.com/@wasaibmela",
  }
};

export const FEATURED_DISHES: MenuItem[] = [
  {
    id: 'chicken-karahi',
    name: 'Desi Chicken Karahi',
    urduName: 'دیسی چکن کڑاہی',
    category: 'Karahi & Handi',
    pricePKR: 1950,
    description: 'Fresh organic Desi chicken wok-cooked over high flame in ripe farm tomatoes, sliced ginger, fresh green chilies, and hand-ground black pepper.',
    ingredients: ['Organic Desi Chicken', 'Fresh Tomatoes', 'Green Chilies', 'Julienne Ginger', 'Desi Ghee', 'Special Karahi Masala'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: false,
    prepTime: '25-30 mins',
    portionSize: 'Half (750g) / Full (1.2kg)',
    calories: '680 kcal'
  },
  {
    id: 'mutton-karahi',
    name: 'Royal Mutton Karahi',
    urduName: 'رائل مٹن کڑاہی',
    category: 'Karahi & Handi',
    pricePKR: 2950,
    description: 'Tender goat meat cooked in traditional heavy iron karahi with garlic butter, crushed black pepper, and secret Multani spice reduction.',
    ingredients: ['Prime Fresh Mutton', 'Fresh Tomatoes', 'Garlic Butter', 'Coarsely Ground Black Pepper', 'Green Coriander'],
    spiceLevel: 'Spicy',
    image: signatureMuttonKarahiImg,
    isPopular: true,
    isChefSpecial: true,
    prepTime: '35-40 mins',
    portionSize: 'Half (750g) / Full (1.2kg)',
    calories: '820 kcal'
  },
  {
    id: 'shahi-dum-biryani',
    name: 'Shahi Multani Dum Biryani',
    urduName: 'شاہی ملتانی دم بریانی',
    category: 'Rice & Biryani',
    pricePKR: 1250,
    description: 'Long-grain aged Basmati rice layered with succulent marinated chicken, saffron milk, caramelized fried onions, and kewra water sealed in clay pot.',
    ingredients: ['Super Kernel Basmati Rice', 'Marinated Chicken', 'Pure Saffron', 'Fried Onions', 'Star Anise', 'Whole Cardamom'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: false,
    prepTime: '20 mins',
    portionSize: 'Serves 2-3 Persons',
    calories: '750 kcal'
  },
  {
    id: 'bbq-platter',
    name: 'Wasaib Special BBQ Platter',
    urduName: 'وسعیب سپیشل باربی کیو پلیٹر',
    category: 'BBQ & Sajji',
    pricePKR: 3450,
    description: 'An opulent feast of Charcoal Seekh Kababs, Malai Boti, Chicken Tikka, Reshmi Kabab, and Bihari Boti served with hot Naans & Mint Raita.',
    ingredients: ['Beef Seekh Kabab', 'Chicken Malai Boti', 'Flame Tikka', 'Reshmi Kabab', 'Kachumar Salad', 'Mint Raita'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '30 mins',
    portionSize: 'Platter for 3-4 Persons',
    calories: '1100 kcal'
  },
  {
    id: 'multani-sajji',
    name: 'Authentic Charcoal Chicken Sajji',
    urduName: 'اصلی چرغہ سجّی',
    category: 'BBQ & Sajji',
    pricePKR: 2200,
    description: 'Whole chicken marinated in sea salt, lime, and crushed coriander, slow-roasted around wood charcoal fires served over spiced Kabuli rice.',
    ingredients: ['Whole Fresh Chicken', 'Rock Salt', 'Fresh Lemon Juice', 'Coriander Seeds', 'Sajji Spice Blend', 'Flavored Rice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '40 mins',
    portionSize: 'Full Chicken (1.4kg) + Rice',
    calories: '950 kcal'
  },
  {
    id: 'clay-handi',
    name: 'Chicken Madhubani Clay Handi',
    urduName: 'چکن مٹکا ہانڈی',
    category: 'Karahi & Handi',
    pricePKR: 2150,
    description: 'Boneless tender chicken cubes simmered in creamy almond-cashew sauce, crushed fenugreek, and fresh cream inside an earthen clay pot.',
    ingredients: ['Boneless Chicken Breasts', 'Heavy Cream', 'Almond Paste', 'Cashew Paste', 'Dried Kasuri Methi', 'Butter'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isPopular: false,
    isChefSpecial: true,
    prepTime: '25-30 mins',
    portionSize: 'Full Clay Pot (Serves 3)',
    calories: '890 kcal'
  },
  {
    id: 'royal-nihari',
    name: 'Shahi Beef Bone Marrow Nihari',
    urduName: 'شاہی نلی نہاری',
    category: 'Traditional Stews',
    pricePKR: 1650,
    description: 'Overnight slow-cooked beef shank stew infusion with rich bone marrow, toasted flour roux, fried onion oil, ginger matchsticks, and lime.',
    ingredients: ['Prime Beef Shank', 'Beef Bone Marrow (Nalli)', 'Slow-roasted Flour Roux', 'Nihari Spice Potency', 'Julienne Ginger', 'Lime'],
    spiceLevel: 'Spicy',
    image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '15 mins',
    portionSize: 'Single Bowl (Heavy Portion)',
    calories: '920 kcal'
  },
  {
    id: 'special-haleem',
    name: 'Zafrani Shahi Haleem',
    urduName: 'زعفرانی شاہی حلیم',
    category: 'Traditional Stews',
    pricePKR: 1100,
    description: 'A velvet harmony of shredded beef, five whole pulses, broken wheat, and zafran simmered for 12 hours and hand-pounded to perfection.',
    ingredients: ['Shredded Beef', 'Chana & Masoor Dal', 'Whole Wheat', 'Pure Saffron', 'Caramelized Onion', 'Mint & Chaat Masala'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=800&q=80',
    isPopular: false,
    isChefSpecial: false,
    prepTime: '15 mins',
    portionSize: 'Medium Bowl',
    calories: '640 kcal'
  },
  {
    id: 'shinwari-lamb',
    name: 'Shinwari Saltish Lamb Karahi',
    urduName: 'شنواری نمکین دم دنبہ',
    category: 'Karahi & Handi',
    pricePKR: 3200,
    description: 'Traditional Tribal Shinwari style lamb cooked strictly in its own natural fat, sea salt, tomatoes, and green chilies. Pure meat flavor.',
    ingredients: ['Fresh Lamb Ribs & Chops', 'Natural Lamb Fat', 'Sea Salt', 'Whole Tomatoes', 'Green Chilies'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '45 mins',
    portionSize: 'Full (1kg)',
    calories: '980 kcal'
  },
  {
    id: 'roghani-naan',
    name: 'Garlic Roghani Naan Basket',
    urduName: 'روغنی نان ٹوکری',
    category: 'Naan & Breads',
    pricePKR: 350,
    description: 'Fresh tandoor baked leavened bread brushed with Desi Ghee, toasted sesame seeds, garlic butter, and kalonji.',
    ingredients: ['Fine Wheat Flour', 'Desi Ghee', 'White Sesame', 'Black Seed (Kalonji)', 'Fresh Garlic'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: false,
    prepTime: '10 mins',
    portionSize: '3 Assorted Naans Basket',
    calories: '320 kcal'
  },
  {
    id: 'multani-halwa',
    name: 'Special Sohan Halwa & Rabri',
    urduName: 'ملتانی سوہن حلوا اور ربڑی',
    category: 'Drinks & Desserts',
    pricePKR: 650,
    description: 'World-famous authentic Multani Sohan Halwa served warm alongside cold condensed thickened Rabri milk topped with pistachios and almonds.',
    ingredients: ['Angoori Wheat', 'Pure Desi Ghee', 'Pistachio', 'Almonds', 'Thick Rabri Milk', 'Cardamom'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '10 mins',
    portionSize: 'Serving for 2',
    calories: '550 kcal'
  },
  {
    id: 'mango-lassi',
    name: 'Multani Chaunsa Mango Lassi',
    urduName: 'ملتانی چونسا مینگو لسی',
    category: 'Drinks & Desserts',
    pricePKR: 450,
    description: 'Rich creamy yogurt smoothie blended with ripe Multani Chaunsa mango pulp and crushed ice, topped with saffron cream.',
    ingredients: ['Multani Chaunsa Mango', 'Fresh Yogurt', 'Full Cream Milk', 'Saffron Threads', 'Crushed Ice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: false,
    prepTime: '5 mins',
    portionSize: '500ml Tall Glass',
    calories: '380 kcal'
  }
];

export const SPECIAL_OFFERS: Deal[] = [
  {
    id: 'family-mela-deal',
    title: 'Grand Family Mela Feast',
    subTitle: 'Ultimate Dining Deal for 6 - 8 Persons',
    pricePKR: 8990,
    originalPricePKR: 11200,
    serves: '6-8 Persons',
    description: 'A lavish Royal spread including Desi Chicken Karahi, BBQ Platter, Shahi Dum Biryani, 8 Roghani Naans, Mint Raita, Salad, and 2L Cold Drinks.',
    itemsIncluded: [
      '1x Full Desi Chicken Karahi',
      '1x Grand BBQ Platter (16 Pieces)',
      '1x Large Shahi Dum Biryani',
      '8x Garlic Roghani Naans',
      '2x Fresh Salad & Mint Raita',
      '1x 2.25L Beverage / 4x Mango Lassi'
    ],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    badge: 'SAVE 20% • BESTSELLER',
    expiryNotice: 'Available Daily for Lunch & Dinner'
  },
  {
    id: 'executive-lunch-deal',
    title: 'Executive Thali & Express Box',
    subTitle: 'Perfect Midday Meal for Professionals',
    pricePKR: 1450,
    originalPricePKR: 1850,
    serves: '1 Person',
    description: 'Individual gourmet brass thali served with Chicken Handi, Malai Boti, Zeera Rice, Fresh Naan, Gulab Jamun dessert, and mint lemonade.',
    itemsIncluded: [
      'Boneless Handi Bowl',
      '2x Malai Boti Skewers',
      'Zafrani Zeera Rice',
      'Hot Tandoori Naan',
      'Gulab Jamun Dessert',
      'Fresh Mint Lemonade'
    ],
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    badge: 'MON - FRI • 12 PM - 4 PM',
    expiryNotice: 'Lunch Hours Exclusive'
  },
  {
    id: 'weekend-buffet',
    title: 'Grand Multani Mela Buffet',
    subTitle: 'Over 40+ Live Counter Delicacies',
    pricePKR: 2850,
    originalPricePKR: 3500,
    serves: 'Per Person (Kids 50% Off)',
    description: 'Unlimited access to live BBQ grill stations, Sajji counters, 8 types of Karahis, live tandoor naans, chaat counter, and 12 dessert specialties.',
    itemsIncluded: [
      'Live BBQ & Sajji Charcoal Station',
      '8 Authentic Karahis & Handi Varieties',
      'Live Hot Tandoor Naans & Kulchas',
      'Fresh Seafood & Mutton Specialties',
      '12 Traditional Desserts & Kheer Bar',
      'Welcome Drinks & Kashmiri Chai'
    ],
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80',
    badge: 'FRIDAY TO SUNDAY',
    expiryNotice: 'Dinner Buffet 7:30 PM - 11:30 PM'
  },
  {
    id: 'royal-catering',
    title: 'Royal Wedding & Daawat Catering',
    subTitle: 'Bring Wasaib Mela Flavors to Your Event',
    pricePKR: 19500,
    originalPricePKR: 24000,
    serves: 'Min 25 Guests (Customizable)',
    description: 'Complete live cooking setup at your venue with traditional shamiana decor, brass tableware, live BBQ chefs, and flawless white-glove hospitality.',
    itemsIncluded: [
      'On-site Charcoal Grill Chefs',
      'Royal Brass & Copper Tableware',
      'Custom Menu Selection',
      'Uniformed Professional Stewards',
      'Live Tandoor & Dessert Stations'
    ],
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    badge: 'CATERING & EVENTS',
    expiryNotice: 'Book 3 Days in Advance'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sizzling Desi Karahi',
    category: 'Dishes',
    image: signatureMuttonKarahiImg,
    description: 'Our iconic mutton karahi prepared with fresh hand-picked tomatoes and spices.'
  },
  {
    id: 'gal-2',
    title: 'Royal Courtyard Dining',
    category: 'Ambience',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    description: 'Lush open-air courtyard with gentle fountain sounds and traditional lantern lighting.'
  },
  {
    id: 'gal-3',
    title: 'Live Charcoal BBQ Pit',
    category: 'Charcoal BBQ',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    description: 'Master chefs grilling juicy boti and seekh kababs over smoldering wood embers.'
  },
  {
    id: 'gal-4',
    title: 'Shahi Biryani Dum Opening',
    category: 'Dishes',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    description: 'Clay pot unsealed to release aromatic saffron steam and basmati perfection.'
  },
  {
    id: 'gal-5',
    title: 'Private Family Executive Lounge',
    category: 'Ambience',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    description: 'Elegantly furnished private air-conditioned family enclosures for cozy gatherings.'
  },
  {
    id: 'gal-6',
    title: 'Multani Sajji Roast',
    category: 'Charcoal BBQ',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
    description: 'Traditional Whole Sajji roasting evenly over open coal embers.'
  },
  {
    id: 'gal-7',
    title: 'Grand Family Celebration Event',
    category: 'Events',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
    description: 'Celebratory family dinner hosted in our decorated event hall.'
  },
  {
    id: 'gal-8',
    title: 'Live Tandoor & Fresh Naans',
    category: 'Dishes',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&q=80',
    description: 'Piping hot roghani naans slapped straight onto clay tandoor walls.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Chaudhry Tariq Mahmood',
    location: 'Multan',
    rating: 5,
    date: 'July 28, 2026',
    comment: 'Without doubt the best Desi Mutton Karahi and Sajji in Multan! The meat melted off the bone, and the courtyard seating with live flute music gave our family an unforgettable evening.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    favoriteDish: 'Royal Mutton Karahi',
    verifiedDiner: true
  },
  {
    id: 'rev-2',
    author: 'Dr. Ayesha Qureshi',
    location: 'Lahore (Visiting Multan)',
    rating: 5,
    date: 'July 20, 2026',
    comment: 'We travelled from Lahore and stopped here based on local recommendations. The Shahi Dum Biryani and Clay Handi were exquisite! Extremely clean, quick service, and family-friendly atmosphere.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    favoriteDish: 'Shahi Multani Dum Biryani',
    verifiedDiner: true
  },
  {
    id: 'rev-3',
    author: 'Malik Zeeshan Ahmad',
    location: 'Multan',
    rating: 5,
    date: 'June 14, 2026',
    comment: 'Wasaib Mela hosted our daughter’s birthday party for 40 guests. The BBQ platter was piping hot, service was top-notch, and the Multani Sohan Halwa dessert left everyone raving!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    favoriteDish: 'Wasaib Special BBQ Platter',
    verifiedDiner: true
  },
  {
    id: 'rev-4',
    author: 'Saman & Hamza Ali',
    location: 'Islamabad',
    rating: 5,
    date: 'May 30, 2026',
    comment: 'The ambience feels like a royal Mughal palace with traditional Multani blue tile accents. The Nihari and garlic Roghani Naan were pure perfection. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    favoriteDish: 'Shahi Beef Bone Marrow Nihari',
    verifiedDiner: true
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Dining',
    question: 'Is all meat served at Wasaib Mela 100% Halal?',
    answer: 'Yes, absolutely! All our beef, mutton, and poultry are 100% fresh, hand-slaughtered Zabiha Halal from certified local suppliers daily.'
  },
  {
    id: 'faq-2',
    category: 'Reservation',
    question: 'Do we need a advance reservation for family dining?',
    answer: 'While walk-in guests are always welcome, we strongly recommend advance table reservations for weekend dinners (Friday – Sunday) and groups larger than 6 persons to avoid wait times.'
  },
  {
    id: 'faq-3',
    category: 'Dining',
    question: 'Do you have private family seating areas?',
    answer: 'Yes, we provide fully carpeted private air-conditioned family executive lounges as well as outdoor courtyard seating with complete privacy screens.'
  },
  {
    id: 'faq-4',
    category: 'Delivery',
    question: 'How far do you deliver in Multan?',
    answer: 'We offer food delivery across all major areas of Multan including Gulgasht, Cantt, DHA, Northern Bypass, Shah Rukn-e-Alam, and Officers Colony via insulated thermal packaging.'
  },
  {
    id: 'faq-5',
    category: 'General',
    question: 'Is parking available at the restaurant?',
    answer: 'Yes, Wasaib Mela offers dedicated free valet parking with secure 24/7 CCTV surveillance for all dining guests.'
  },
  {
    id: 'faq-6',
    category: 'General',
    question: 'Can I customize the spice level of my Karahi or Handi?',
    answer: 'Yes! Every Karahi and Handi is cooked fresh to order in individual wok pans, so you can request Mild, Medium, Spicy, or Traditional Desi extra hot.'
  }
];
