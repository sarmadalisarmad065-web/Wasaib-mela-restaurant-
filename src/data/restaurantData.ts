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
  googleMapShareUrl: "https://maps.app.goo.gl/TGrD0a2BYtGAYOqGv",
  socials: {
    facebook: "https://facebook.com/wasaibmela",
    instagram: "https://instagram.com/wasaibmela",
    whatsapp: "https://wa.me/923008639200?text=Hello%20Wasaib%20Mela%20Restaurant,%20I%20would%20like%20to%20reserve%20a%20table%20or%20place%20an%20order.",
    youtube: "https://youtube.com/@wasaibmela",
  }
};

export const FEATURED_DISHES: MenuItem[] = [
  // --- KARAHI & HANDI ---
  {
    id: 'chicken-karahi',
    name: 'Desi Chicken Karahi',
    urduName: 'دیسی چکن کڑاہی',
    category: 'Karahi & Handi',
    pricePKR: 1950,
    description: 'Fresh organic Desi chicken wok-cooked over high flame in ripe farm tomatoes, sliced ginger, fresh green chilies, and hand-ground black pepper.',
    ingredients: ['Organic Desi Chicken', 'Fresh Tomatoes', 'Green Chilies', 'Julienne Ginger', 'Desi Ghee'],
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
    ingredients: ['Prime Fresh Mutton', 'Fresh Tomatoes', 'Garlic Butter', 'Coarsely Ground Black Pepper'],
    spiceLevel: 'Spicy',
    image: signatureMuttonKarahiImg,
    isPopular: true,
    isChefSpecial: true,
    prepTime: '35-40 mins',
    portionSize: 'Half (750g) / Full (1.2kg)',
    calories: '820 kcal'
  },
  {
    id: 'clay-handi',
    name: 'Chicken Madhubani Clay Handi',
    urduName: 'چکن مٹکا ہانڈی',
    category: 'Karahi & Handi',
    pricePKR: 2150,
    description: 'Boneless tender chicken cubes simmered in creamy almond-cashew sauce, crushed fenugreek, and fresh cream inside an earthen clay pot.',
    ingredients: ['Boneless Chicken', 'Heavy Cream', 'Almond Paste', 'Kasuri Methi'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    isPopular: false,
    isChefSpecial: true,
    prepTime: '25-30 mins',
    portionSize: 'Full Clay Pot (Serves 3)',
    calories: '890 kcal'
  },
  {
    id: 'shinwari-lamb',
    name: 'Shinwari Saltish Lamb Karahi',
    urduName: 'شنواری نمکین دم دنبہ',
    category: 'Karahi & Handi',
    pricePKR: 3200,
    description: 'Traditional Tribal Shinwari style lamb cooked strictly in its own natural fat, sea salt, tomatoes, and green chilies.',
    ingredients: ['Fresh Lamb Ribs', 'Natural Lamb Fat', 'Sea Salt', 'Whole Tomatoes'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '45 mins',
    portionSize: 'Full (1kg)',
    calories: '980 kcal'
  },

  // --- BBQ & SAJJI ---
  {
    id: 'bbq-platter',
    name: 'Wasaib Special BBQ Platter',
    urduName: 'وسعیب سپیشل باربی کیو پلیٹر',
    category: 'BBQ & Sajji',
    pricePKR: 3450,
    description: 'An opulent feast of Charcoal Seekh Kababs, Malai Boti, Chicken Tikka, Reshmi Kabab, and Bihari Boti served with hot Naans & Mint Raita.',
    ingredients: ['Beef Seekh Kabab', 'Chicken Malai Boti', 'Flame Tikka', 'Reshmi Kabab'],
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
    ingredients: ['Whole Fresh Chicken', 'Rock Salt', 'Fresh Lemon Juice', 'Kabuli Rice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '40 mins',
    portionSize: 'Full Chicken (1.4kg) + Rice',
    calories: '950 kcal'
  },

  // --- PIZZA & PASTA ---
  {
    id: 'wasaib-special-pizza',
    name: 'Wasaib Special Pizza',
    urduName: 'وسیب اسپیشل پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 580,
    description: 'Signature loaded pizza with smoked chicken, kabab bites, mushrooms, jalapeños, black olives, and double mozzarella cheese.',
    ingredients: ['Smoked Chicken', 'Kabab Crust', 'Mozzarella', 'Jalapeños', 'Special Sauce'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '20 mins',
    portionSize: 'Small / Medium / Large',
    calories: '780 kcal'
  },
  {
    id: 'supreme-pizza',
    name: 'Supreme Pizza',
    urduName: 'سپریم پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 560,
    description: 'Classic pizza topped with chicken fajita, capsicum, onions, mushrooms, olives, and melted cheese.',
    ingredients: ['Chicken Fajita', 'Bell Peppers', 'Onions', 'Olives', 'Mozzarella'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '18 mins',
    portionSize: 'Standard Pizza',
    calories: '720 kcal'
  },
  {
    id: 'tikka-pizza',
    name: 'Tikka Pizza',
    urduName: 'ٹکا پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 560,
    description: 'Traditional Pakistani spiced chicken tikka chunks over tangy pizza sauce and gooey mozzarella cheese.',
    ingredients: ['Chicken Tikka', 'Onions', 'Cheese', 'Pizza Sauce'],
    spiceLevel: 'Spicy',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins',
    portionSize: 'Standard Pizza',
    calories: '710 kcal'
  },
  {
    id: 'fajita-pizza',
    name: 'Fajita Pizza',
    urduName: 'فجیتا پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 560,
    description: 'Mexican style spicy chicken fajita with green bell peppers, sweet corn, and rich melted cheese.',
    ingredients: ['Chicken Fajita', 'Capsicum', 'Sweet Corn', 'Mozzarella'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80',
    prepTime: '18 mins',
    portionSize: 'Standard Pizza',
    calories: '690 kcal'
  },
  {
    id: 'kabab-crunch-pizza',
    name: 'Kabab Crunch Pizza',
    urduName: 'کباب کرنچ پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 580,
    description: 'Crunchy stuffed crust loaded with seekh kabab pieces, crispy onions, and signature garlic ranch sauce.',
    ingredients: ['Seekh Kabab Crust', 'Crispy Onions', 'Garlic Ranch', 'Mozzarella'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '20 mins',
    portionSize: 'Standard Pizza',
    calories: '810 kcal'
  },
  {
    id: 'peri-peri-pizza',
    name: 'Peri Peri Pizza',
    urduName: 'پیری پیری پیزا',
    category: 'Pizza & Pasta',
    pricePKR: 1450,
    description: 'Family sized peri peri spiced chicken pizza topped with fiery chilies and rich cream cheese drizzle.',
    ingredients: ['Peri Peri Chicken', 'Cream Cheese', 'Chili Flakes', 'Mozzarella'],
    spiceLevel: 'Spicy',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=800&q=80',
    prepTime: '22 mins',
    portionSize: 'Family Large Pizza',
    calories: '1150 kcal'
  },
  {
    id: 'wasaib-special-pasta',
    name: 'Wasaib Special Pasta',
    urduName: 'وسیب اسپیشل پاسستا',
    category: 'Pizza & Pasta',
    pricePKR: 500,
    description: 'Penne pasta tossed in a rich pink blush sauce, grilled chicken breast, mushrooms, and melted parmesan.',
    ingredients: ['Penne Pasta', 'Grilled Chicken', 'Pink Sauce', 'Parmesan Cheese'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281270?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '15 mins',
    portionSize: 'Single Bowl',
    calories: '620 kcal'
  },
  {
    id: 'alfredo-pasta',
    name: 'Al-Faredo Pasta',
    urduName: 'الفریڈو پاسستا',
    category: 'Pizza & Pasta',
    pricePKR: 450,
    description: 'Fettuccine pasta coat in silky heavy butter cream, roasted garlic, sliced mushrooms, and seasoned chicken boti.',
    ingredients: ['Fettuccine', 'Heavy Cream', 'Garlic Butter', 'Grilled Chicken', 'Parmesan'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins',
    portionSize: 'Single Bowl',
    calories: '690 kcal'
  },

  // --- BURGERS, ROLLS & FRIES ---
  {
    id: 'zinger-burger',
    name: 'Crispy Zinger Burger',
    urduName: 'زنگر برگر',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 380,
    description: 'Golden fried extra crispy chicken thigh fillet topped with iceberg lettuce and secret garlic mayonnaise in a toasted sesame bun.',
    ingredients: ['Crispy Chicken Fillet', 'Iceberg Lettuce', 'Garlic Mayo', 'Sesame Bun'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '12 mins',
    portionSize: '1 Burger',
    calories: '540 kcal'
  },
  {
    id: 'chicken-petty-burger',
    name: 'Chicken Patty Burger',
    urduName: 'چکن پیٹی برگر',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 290,
    description: 'Classic chicken patty burger with crunchy slaw, tomato slices, and tangy chili garlic sauce.',
    ingredients: ['Chicken Patty', 'Coleslaw', 'Chili Mayo', 'Burger Bun'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins',
    portionSize: '1 Burger',
    calories: '420 kcal'
  },
  {
    id: 'crispy-chicken-piece',
    name: 'Chicken Crispy Piece (2 Pcs)',
    urduName: 'چکن کرسپی پیس',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 550,
    description: 'Deep fried crispy broast chicken pieces served with garlic sauce.',
    ingredients: ['Fried Chicken', 'Secret Coating Spices', 'Garlic Sauce'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=800&q=80',
    prepTime: '15 mins',
    portionSize: '2 Pieces Broast',
    calories: '610 kcal'
  },
  {
    id: 'paratha-roll',
    name: 'Chicken Paratha Roll',
    urduName: 'پراٹھا رول',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 290,
    description: 'Flaky tandoori paratha wrapped around flame-grilled BBQ chicken boti, sliced onions, and green chutney.',
    ingredients: ['Crispy Paratha', 'BBQ Chicken', 'Mint Chutney', 'Onions'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '10 mins',
    portionSize: '1 Roll',
    calories: '480 kcal'
  },
  {
    id: 'kabab-paratha-roll',
    name: 'Kabab Paratha Roll',
    urduName: 'کباب پراٹھا رول',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 320,
    description: 'Charcoal grilled beef seekh kabab tucked into a hot flaky paratha with spicy sauce.',
    ingredients: ['Beef Seekh Kabab', 'Hot Paratha', 'Special Garlic Dip'],
    spiceLevel: 'Spicy',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
    prepTime: '10 mins',
    portionSize: '1 Roll',
    calories: '520 kcal'
  },
  {
    id: 'zinger-paratha-roll',
    name: 'Zinger Paratha Roll',
    urduName: 'زنگر پراٹھا رول',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 350,
    description: 'Crispy zinger chicken strips with cheese sauce wrapped inside a golden fried paratha.',
    ingredients: ['Zinger Strips', 'Golden Paratha', 'Mayo & Cheese Sauce'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '12 mins',
    portionSize: '1 Roll',
    calories: '590 kcal'
  },
  {
    id: 'chicken-shawarma',
    name: 'Chicken Shawarma',
    urduName: 'چکن شوارما',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 220,
    description: 'Arabic style chicken shawarma wrapped in pita bread with pickled cucumbers and garlic toum sauce.',
    ingredients: ['Shredded Chicken', 'Pita Bread', 'Garlic Mayo Sauce', 'Pickles'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=800&q=80',
    prepTime: '8 mins',
    portionSize: '1 Shawarma',
    calories: '360 kcal'
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    urduName: 'فرینچ فرائز',
    category: 'Burgers, Rolls & Fries',
    pricePKR: 330,
    description: 'Golden crispy potatoes sprinkled with special chaat masala and served with ketchup.',
    ingredients: ['Potato Fries', 'Chaat Masala', 'Tomato Ketchup'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=800&q=80',
    prepTime: '8 mins',
    portionSize: 'Large Basket',
    calories: '380 kcal'
  },

  // --- RICE & BIRYANI ---
  {
    id: 'shahi-dum-biryani',
    name: 'Shahi Multani Dum Biryani',
    urduName: 'شاہی ملتانی دم بریانی',
    category: 'Rice & Biryani',
    pricePKR: 1250,
    description: 'Long-grain aged Basmati rice layered with succulent marinated chicken, saffron milk, caramelized fried onions, and kewra water sealed in clay pot.',
    ingredients: ['Super Kernel Basmati Rice', 'Marinated Chicken', 'Pure Saffron', 'Fried Onions'],
    spiceLevel: 'Medium',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: false,
    prepTime: '20 mins',
    portionSize: 'Serves 2-3 Persons',
    calories: '750 kcal'
  },

  // --- BAR & BEVERAGES ---
  {
    id: 'mint-margritta',
    name: 'Mint Margritta',
    urduName: 'منت مارگریتا',
    category: 'Bar & Beverages',
    pricePKR: 220,
    description: 'Refreshing blend of crushed fresh mint leaves, lemon juice, black salt, and sprite soda.',
    ingredients: ['Fresh Mint', 'Lemon Juice', 'Sprite', 'Black Salt', 'Crushed Ice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '5 mins',
    portionSize: 'Tall Glass',
    calories: '120 kcal'
  },
  {
    id: 'lemonade',
    name: 'Lemonade',
    urduName: 'لیمونیڈ',
    category: 'Bar & Beverages',
    pricePKR: 160,
    description: 'Fresh chilled lemon juice sweetened with sugar syrup and crushed ice.',
    ingredients: ['Fresh Lemon', 'Sugar Syrup', 'Chilled Water'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins',
    portionSize: '1 Glass',
    calories: '90 kcal'
  },
  {
    id: 'falsa-juice',
    name: 'Falsa Juice (Seasonal)',
    urduName: 'فالسہ جوس',
    category: 'Bar & Beverages',
    pricePKR: 160,
    description: 'Sweet and tangy fresh seasonal falsa berry juice with black salt.',
    ingredients: ['Fresh Falsa Berries', 'Black Salt', 'Crushed Ice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '5 mins',
    portionSize: '1 Glass',
    calories: '110 kcal'
  },
  {
    id: 'pina-colada',
    name: 'Pina Colada',
    urduName: 'بینا کولاڈا',
    category: 'Bar & Beverages',
    pricePKR: 350,
    description: 'Tropical blend of pineapple juice, rich coconut cream, and crushed ice.',
    ingredients: ['Pineapple Juice', 'Coconut Cream', 'Vanilla Cream', 'Ice'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '5 mins',
    portionSize: '1 Glass',
    calories: '280 kcal'
  },
  {
    id: 'khoya-khajoor-shake',
    name: 'Khoya Khajoor Milk Shake',
    urduName: 'کھویا کھجور ملک شیک',
    category: 'Bar & Beverages',
    pricePKR: 450,
    description: 'Rich energy shake made with sweet Iranian dates, fresh khoya, chilled milk, and crushed almonds.',
    ingredients: ['Premium Dates', 'Pure Khoya', 'Full Cream Milk', 'Almonds'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '7 mins',
    portionSize: 'Heavy Glass',
    calories: '420 kcal'
  },
  {
    id: 'ice-cream-shake',
    name: 'Ice Cream Shake',
    urduName: 'آئس کریم شیک',
    category: 'Bar & Beverages',
    pricePKR: 380,
    description: 'Thick shake blended with premium vanilla or chocolate ice cream and fresh milk.',
    ingredients: ['Dairy Ice Cream', 'Fresh Milk', 'Chocolate Drizzle'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins',
    portionSize: '1 Glass',
    calories: '390 kcal'
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    urduName: 'کولڈ کافی',
    category: 'Bar & Beverages',
    pricePKR: 450,
    description: 'Creamy cold espresso blended with chilled milk and topped with dark chocolate syrup.',
    ingredients: ['Espresso Coffee', 'Chilled Milk', 'Chocolate Syrup', 'Ice Cream Scoop'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '5 mins',
    portionSize: '1 Glass',
    calories: '310 kcal'
  },
  {
    id: 'special-doodh-pati',
    name: 'Special Doodh Pati',
    urduName: 'اسپیشل دودھ پتی',
    category: 'Bar & Beverages',
    pricePKR: 110,
    description: 'Authentic Pakistani karak tea boiled pure milk with green cardamom.',
    ingredients: ['Black Tea', 'Pure Milk', 'Green Cardamom', 'Sugar'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '8 mins',
    portionSize: 'Traditional Clay Cup',
    calories: '150 kcal'
  },
  {
    id: 'special-shakar-chai',
    name: 'Special Shakar Chai',
    urduName: 'اسپیشل شکر چائے',
    category: 'Bar & Beverages',
    pricePKR: 130,
    description: 'Traditional Desi tea sweetened with organic brown shakar (unrefined cane sugar).',
    ingredients: ['Black Tea', 'Organic Shakar', 'Whole Milk'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=800&q=80',
    prepTime: '8 mins',
    portionSize: '1 Cup',
    calories: '140 kcal'
  },
  {
    id: 'cappuccino-coffee',
    name: 'Cappuccino Coffee',
    urduName: 'کیپوچینو کافی',
    category: 'Bar & Beverages',
    pricePKR: 350,
    description: 'Hot espresso topped with steamed milk foam and cocoa powder.',
    ingredients: ['Espresso Roast', 'Steamed Milk Foam', 'Cocoa Powder'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    prepTime: '6 mins',
    portionSize: 'Hot Mug',
    calories: '180 kcal'
  },

  // --- DRINKS & DESSERTS ---
  {
    id: 'wasaib-special-ice-cream',
    name: 'Wasaib Mela Special Ice Cream',
    urduName: 'وسیب اسپیشل آئس کریم',
    category: 'Drinks & Desserts',
    pricePKR: 550,
    description: 'Royal dessert bowl featuring 3 scoops of premium ice cream, crushed nuts, fresh fruits, and caramel syrup.',
    ingredients: ['Assorted Ice Cream', 'Dry Fruits', 'Fresh Strawberry/Mango', 'Caramel Syrup'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '5 mins',
    portionSize: 'Generous Bowl',
    calories: '490 kcal'
  },
  {
    id: 'tutti-fruty',
    name: 'Tutti Fruty Dessert',
    urduName: 'توتھی فروٹی',
    category: 'Drinks & Desserts',
    pricePKR: 450,
    description: 'Colorful layer of vanilla ice cream, candied papaya bits, roasted almonds, and cherry sauce.',
    ingredients: ['Vanilla Ice Cream', 'Tutti Frutti Bits', 'Roasted Almonds', 'Cherry Sundae'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80',
    prepTime: '5 mins',
    portionSize: 'Glass Cup',
    calories: '390 kcal'
  },
  {
    id: 'wasaib-special-qulfi',
    name: 'Wasaib Mela Special Qulfi',
    urduName: 'وسیب میلہ اسپیشل قلفی',
    category: 'Drinks & Desserts',
    pricePKR: 80,
    description: 'Traditional creamy khoya qulfi on stick infused with cardamom and pistachios.',
    ingredients: ['Pure Condensed Milk', 'Khoya', 'Pistachio', 'Cardamom'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    prepTime: '2 mins',
    portionSize: '1 Stick Qulfi',
    calories: '180 kcal'
  },
  {
    id: 'special-kheer',
    name: 'Special Matka Kheer',
    urduName: 'اسپیشل کھیر',
    category: 'Drinks & Desserts',
    pricePKR: 250,
    description: 'Slow-cooked rice pudding served chilled in traditional earthen clay bowl topped with silver leaf (vark) and almonds.',
    ingredients: ['Slow Cooked Rice', 'Full Cream Milk', 'Silver Leaf', 'Crushed Nuts'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1517244680791-3c99092c431d?auto=format&fit=crop&w=800&q=80',
    prepTime: '3 mins',
    portionSize: 'Clay Earthen Matka',
    calories: '310 kcal'
  },
  {
    id: 'multani-halwa',
    name: 'Special Sohan Halwa & Rabri',
    urduName: 'ملتانی سوہن حلوا اور ربڑی',
    category: 'Drinks & Desserts',
    pricePKR: 650,
    description: 'World-famous authentic Multani Sohan Halwa served warm alongside cold condensed thickened Rabri milk topped with pistachios.',
    ingredients: ['Angoori Wheat', 'Pure Desi Ghee', 'Pistachio', 'Almonds', 'Thick Rabri Milk'],
    spiceLevel: 'Mild',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isChefSpecial: true,
    prepTime: '5 mins',
    portionSize: 'Serving for 2',
    calories: '550 kcal'
  }
];

export const SPECIAL_OFFERS: Deal[] = [
  {
    id: 'deal-1-zinger-combo',
    title: 'Deal # 1 - Zinger Combo',
    subTitle: 'Zinger Burger + Reg. Fries + Reg. Drink',
    pricePKR: 520,
    originalPricePKR: 650,
    serves: '1 Person',
    description: 'Crispy Zinger Burger served hot with a portion of regular French Fries and a refreshing soft drink.',
    itemsIncluded: [
      '1x Crispy Zinger Burger',
      '1x Regular French Fries',
      '1x Regular Soft Drink'
    ],
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    badge: 'POPULAR COMBO DEAL',
    expiryNotice: 'Available Daily'
  },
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
