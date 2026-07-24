export type ThemeMode = 'light' | 'dark';

export interface MenuItem {
  id: string;
  name: string;
  italianName?: string;
  category: 'conti-rolls' | 'hot-paninis' | 'pasta-hot' | 'salads' | 'sweets-coffee' | 'catering-platters';
  description: string;
  price: number;
  image: string;
  dietary: ('gluten-free' | 'vegetarian' | 'vegan' | 'spicy' | 'signature' | 'staff-pick')[];
  popular?: boolean;
  calories?: string;
  prepTime?: string;
  customizations?: {
    breads?: string[];
    extraToppings?: { name: string; price: number }[];
    sauces?: string[];
  };
}

export interface CartItem {
  id: string; // unique cart line item id
  menuItem: MenuItem;
  quantity: number;
  selectedBread?: string;
  selectedToppings?: { name: string; price: number }[];
  selectedSauce?: string;
  specialInstructions?: string;
  totalUnitPrice: number;
}

export interface CateringPackage {
  id: string;
  title: string;
  subtitle: string;
  pricePerPerson: number;
  minPeople: number;
  description: string;
  image: string;
  includes: string[];
  recommendedFor: string;
}

export interface TableBooking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seatingArea: 'indoor-booth' | 'outdoor-piazza' | 'bar-counter';
  occasion?: string;
  specialRequests?: string;
  createdAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface CateringQuoteRequest {
  id: string;
  contactName: string;
  companyName?: string;
  email: string;
  phone: string;
  eventDate: string;
  eventTime: string;
  guestCount: number;
  packageType: string;
  budgetRange?: string;
  dietaryNotes?: string;
  deliveryAddress: string;
  status: 'new' | 'quoted' | 'confirmed';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorRole: string;
  authorImage: string;
  publishedDate: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedOrder?: boolean;
  dishRecommended?: string;
  avatar?: string;
}

export interface FaqItem {
  id: string;
  category: 'ordering' | 'catering' | 'menu-dietary' | 'location';
  question: string;
  answer: string;
}

export interface StoreAnnouncement {
  id: string;
  text: string;
  active: boolean;
  type: 'info' | 'special' | 'event';
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: 'behind-the-scenes' | 'recipe-craft' | 'catering' | 'perth-vibe';
  videoUrl: string;
  posterImage: string;
  views?: string;
  featured?: boolean;
}
