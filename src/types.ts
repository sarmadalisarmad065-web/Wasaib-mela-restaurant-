export type FoodCategory = 
  | 'All' 
  | 'Karahi & Handi' 
  | 'BBQ & Sajji' 
  | 'Pizza & Pasta'
  | 'Burgers, Rolls & Fries'
  | 'Rice & Biryani' 
  | 'Bar & Beverages' 
  | 'Drinks & Desserts';

export interface MenuItem {
  id: string;
  name: string;
  urduName?: string;
  category: FoodCategory;
  pricePKR: number;
  description: string;
  ingredients: string[];
  spiceLevel: 'Mild' | 'Medium' | 'Spicy' | 'Extra Hot';
  image: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
  isNew?: boolean;
  prepTime: string;
  calories?: string;
  portionSize: string;
}

export interface CartItem {
  dish: MenuItem;
  quantity: number;
  selectedSpice?: string;
  specialNote?: string;
}

export interface Deal {
  id: string;
  title: string;
  subTitle: string;
  pricePKR: number;
  originalPricePKR: number;
  serves: string;
  description: string;
  itemsIncluded: string[];
  image: string;
  badge: string;
  expiryNotice?: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
  favoriteDish?: string;
  verifiedDiner: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Dining' | 'Reservation' | 'Delivery' | 'General';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'All' | 'Dishes' | 'Ambience' | 'Charcoal BBQ' | 'Events';
  image: string;
  description: string;
}

export interface ReservationData {
  id?: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  diningArea: 'Family Dining Hall' | 'Courtyard & Fountain' | 'Executive Private Lounge' | 'Roof Garden';
  specialRequests?: string;
  occasion?: string;
  status?: 'Confirmed' | 'Pending';
}

export interface ContactInfo {
  name: string;
  tagline: string;
  address: string;
  city: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsappNumber: string;
  email: string;
  businessHoursWeekdays: string;
  businessHoursWeekend: string;
  googleMapEmbedUrl: string;
  googleMapShareUrl?: string;
  socials: {
    facebook: string;
    instagram: string;
    whatsapp: string;
    youtube: string;
  };
}
