import { MenuItem, CateringPackage, BlogPost, Review, FaqItem, StoreAnnouncement, VideoItem } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Continental Rolls (The Famous Perth Conti Roll)
  {
    id: 'conti-01',
    name: "The Famous Godfather Conti",
    italianName: "Il Padrino Conti Roll",
    category: 'conti-rolls',
    description: "Perth's premier continental roll. Triple layer mortadella, sopressa salami, prosciuttino, pickled eggplant, provolone cheese, & Sicilian olive tapenade on crusty Italian roll.",
    price: 16.50,
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    popular: true,
    calories: "680 kcal",
    prepTime: "5 mins",
    customizations: {
      breads: ["Crusty Italian Baguette (Original)", "Schiacciata Flatbread", "Gluten-Free Ciabatta (+$2.50)"],
      extraToppings: [
        { name: "Extra Prosciutto di Parma", price: 3.50 },
        { name: "Fresh Fior di Latte Mozzarella", price: 2.50 },
        { name: "House Chili Oil", price: 1.00 },
        { name: "Double Cheese", price: 2.00 }
      ],
      sauces: ["Sicilian Olive Tapenade", "Nonna's Garlic Aioli", "Extra Virgin Olive Oil & Balsamic"]
    }
  },
  {
    id: 'conti-02',
    name: "Joey's Spicy Sopressa & Stracciatella",
    italianName: "La Diavola Piccante",
    category: 'conti-rolls',
    description: "Hot calabrese sopressa salami, creamy whipped stracciatella cheese, hot honey glaze, & fresh wild rocket on stone-baked schiacciata.",
    price: 17.00,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800",
    dietary: ['spicy', 'signature'],
    popular: true,
    calories: "720 kcal",
    prepTime: "5 mins",
    customizations: {
      breads: ["Schiacciata Flatbread", "Crusty Italian Baguette", "Gluten-Free Ciabatta (+$2.50)"],
      extraToppings: [
        { name: "Double Hot Honey Dip", price: 1.50 },
        { name: "Pickled Jalapeños", price: 1.00 },
        { name: "Crispy Prosciutto", price: 3.50 }
      ]
    }
  },
  {
    id: 'conti-03',
    name: "Truffle Mortadella & Pistachio Crumb",
    italianName: "Mortadella al Tartufo e Pistacchio",
    category: 'conti-rolls',
    description: "Artisan black truffle mortadella, whipped ricotta, crushed Bronte pistachios, lemon zest, and baby spinach.",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    popular: true,
    calories: "640 kcal",
    prepTime: "5 mins"
  },
  {
    id: 'conti-04',
    name: "The Garden Caprese (Vegetarian)",
    italianName: "Caprese Fresca Veloce",
    category: 'conti-rolls',
    description: "Ripe heirloom tomatoes, fresh fior di latte mozzarella balls, house basil pesto, balsamic reduction, & extra virgin olive oil.",
    price: 15.00,
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
    dietary: ['vegetarian'],
    calories: "520 kcal",
    prepTime: "4 mins"
  },
  {
    id: 'conti-05',
    name: "Vegan Sicilian Grilled Eggplant & Artichoke",
    italianName: "Melanzane e Carciofi Vegan",
    category: 'conti-rolls',
    description: "Charred marinated eggplant, grilled artichoke hearts, sundried tomato paste, roasted red peppers, & toasted pine nuts.",
    price: 15.50,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800",
    dietary: ['vegan', 'gluten-free'],
    calories: "480 kcal",
    prepTime: "5 mins"
  },

  // Hot Paninis & Subs
  {
    id: 'hot-01',
    name: "Nonna's Famous Meatball Sub",
    italianName: "Polpette della Nonna Toastato",
    category: 'hot-paninis',
    description: "Slow-braised pork & beef meatballs in rich 8-hour San Marzano sugo, melted smoked scamorza cheese, & fresh basil on toasted Italian roll.",
    price: 17.50,
    image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    popular: true,
    calories: "780 kcal",
    prepTime: "7 mins"
  },
  {
    id: 'hot-02',
    name: "Tuscan Herb Chicken Schnitzel Melt",
    italianName: "Pollo Cotoletta e Mozzarella",
    category: 'hot-paninis',
    description: "Crispy herb-crusted chicken schnitzel, melted provolone, creamy Calabrian chili mayo, baby wild arugula, & shaved parmesan.",
    price: 17.00,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    popular: true,
    calories: "810 kcal",
    prepTime: "6 mins"
  },
  {
    id: 'hot-03',
    name: "Slow-Cooked Italian Beef Dip",
    italianName: "Manzo Brasato con Giardiniera",
    category: 'hot-paninis',
    description: "12-hour braised shredded chuck beef, house pickled spicy giardiniera, horseradish cream, served with savory rosemary jus for dipping.",
    price: 18.50,
    image: "https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature'],
    calories: "760 kcal",
    prepTime: "7 mins"
  },

  // Pasta & Hot Bowls
  {
    id: 'pasta-01',
    name: "Rigatoni Bolognese Tradizionale",
    italianName: "Rigatoni al Ragù Bolognese",
    category: 'pasta-hot',
    description: "Bronze-cut rigatoni tossed in Nonna Zaza's authentic beef & veal ragù, topped with freshly grated Parmigiano-Reggiano.",
    price: 19.50,
    image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281288?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature'],
    popular: true,
    calories: "690 kcal",
    prepTime: "8 mins"
  },
  {
    id: 'pasta-02',
    name: "Spaghetti Cacio e Pepe",
    italianName: "Spaghetti Cacio e Pepe",
    category: 'pasta-hot',
    description: "Classic Roman pasta with aged Pecorino Romano cheese, freshly cracked black peppercorns, and silky starchy pasta water emulsion.",
    price: 18.00,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800",
    dietary: ['vegetarian'],
    calories: "610 kcal",
    prepTime: "6 mins"
  },

  // Salads
  {
    id: 'salad-01',
    name: "Sicilian Chopped Burrata Salad",
    italianName: "Insalata Siciliana con Burrata",
    category: 'salads',
    description: "Whole fresh 125g WA Burrata over wild rocket, marinated chickpeas, cherry tomatoes, kalamata olives, fennel slices, and lemon oregano vinaigrette.",
    price: 18.50,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    dietary: ['vegetarian', 'gluten-free'],
    popular: true,
    calories: "450 kcal",
    prepTime: "5 mins"
  },

  // Sweets & Coffee
  {
    id: 'sweet-01',
    name: "Hand-Filled Sicilian Ricotta Cannoli",
    italianName: "Cannolo Siciliano della Casa",
    category: 'sweets-coffee',
    description: "Crispy fried wine pastry shell filled fresh to order with sweet sheep's milk ricotta, dark chocolate chips, & crushed pistachio dust.",
    price: 5.50,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    popular: true,
    prepTime: "2 mins"
  },
  {
    id: 'sweet-02',
    name: "Grandmama's Secret Tiramisu Cup",
    italianName: "Tiramisù al Mascarpone e Caffè",
    category: 'sweets-coffee',
    description: "Layers of espresso-soaked savoiardi ladyfingers, rich mascarpone cream, dark Marsala wine splash, & dusted Dutch cocoa powder.",
    price: 8.50,
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature'],
    popular: true,
    prepTime: "1 min"
  },
  {
    id: 'sweet-03',
    name: "Joey Zaza Custom Espresso Roast Coffee",
    italianName: "Caffè Espresso Artigianale",
    category: 'sweets-coffee',
    description: "Single origin specialty roast roasted right here in WA. Chocolate notes, velvety crema. Available as Flat White, Cappuccino, Latte, Long Black.",
    price: 4.80,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
    dietary: ['signature', 'staff-pick'],
    prepTime: "3 mins"
  }
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'cat-01',
    title: "The Executive CBD Platter Box",
    subtitle: "Ideal for boardroom lunches, client meetings & team wins",
    pricePerPerson: 22.50,
    minPeople: 6,
    description: "An assortment of gourmet mini continental rolls, cut into bite-sized halves. Includes Godfather Conti, Truffle Mortadella, and Caprese Roll.",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    includes: [
      "Mixed Gourmet Conti Rolls & Paninis (2 pieces per person)",
      "Sicilian Marinated Olive Bowl & House Pickles",
      "Handmade Mini Cannoli Dessert Tray",
      "Biodegradable Napkins & Timber Tongs"
    ],
    recommendedFor: "Corporate Lunches & Client Meetings"
  },
  {
    id: 'cat-02',
    title: "Nonna's Italian Feast Grazing Box",
    subtitle: "The ultimate cocktail party or celebration grazing spread",
    pricePerPerson: 28.00,
    minPeople: 10,
    description: "Artisan charcuterie featuring Prosciutto di Parma, Sopressa, Truffle Mortadella, WA Burrata, Aged Provolone, Cannoli, Focaccia & Fruit.",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=800",
    includes: [
      "Assorted Cured Meats & Artisan Italian Cheeses",
      "House-Baked Rosemary & Sea Salt Focaccia",
      "Grissini Breadsticks & Truffle Honey",
      "Seasonal Italian Figs, Grapes & Nuts",
      "Mini Tiramisu & Cannoli Dessert Selection"
    ],
    recommendedFor: "Friday Afternoon Drinks, Birthdays & Weddings"
  },
  {
    id: 'cat-03',
    title: "Hot Pasta Tray & Meatball Buffet",
    subtitle: "Warm, comforting hot buffet catering for hungry groups",
    pricePerPerson: 24.00,
    minPeople: 12,
    description: "Generous deep foil trays of piping hot Rigatoni Bolognese or Cacio e Pepe, Nonna's Meatballs in Sugo, and Italian Garden Salad.",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=800",
    includes: [
      "Hot Rigatoni Bolognese or Penne Arrabbiata Tray",
      "Slow-Braised Nonna's Meatball Bowls",
      "Warm Garlic Herb Focaccia Bread",
      "Italian Chopped Rocket & Parmesan Salad"
    ],
    recommendedFor: "Office Parties & Conferences"
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: "Marcus Vance",
    role: "Senior Partner, St Georges Tce Firm",
    rating: 5,
    comment: "Hands down the single best Conti Roll in Western Australia! The bread is always crispy on the outside and soft inside, prosciutto is razor thin, and the hot honey sopressa is addictive. We order corporate catering from Joey Zaza's every single Friday without fail.",
    date: "2 days ago",
    verifiedOrder: true,
    dishRecommended: "The Famous Godfather Conti",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 'rev-2',
    author: "Elena Rossi",
    role: "Perth Foodie & Architect",
    rating: 5,
    comment: "Being Italian-Australian, I am super fussy about cannoli and espresso. Joey Zaza's fills the cannoli freshly on the spot so the shell stays crunchy. The staff are warm, loud, and full of Perth CBD energy!",
    date: "1 week ago",
    verifiedOrder: true,
    dishRecommended: "Hand-Filled Sicilian Cannoli",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 'rev-3',
    author: "David Lawson",
    role: "Operations Lead, Rio Tinto CBD",
    rating: 5,
    comment: "Joey Zaza's catered our 80-person executive quarterly meeting. Delivery was on time to St Georges Terrace, packaging was stunning, and the hot pasta trays disappeared in 10 minutes. Exceptional service!",
    date: "2 weeks ago",
    verifiedOrder: true,
    dishRecommended: "Executive CBD Platter Box",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: "The History of the Perth Continental Roll & Why Joey Zaza's Reigns Supreme",
    slug: "perth-continental-roll-history",
    excerpt: "Discover how post-war Italian immigrants brought the iconic Conti Roll to Western Australia and how Nonna Zaza's recipe perfected it.",
    content: `When Italian migrants arrived in Western Australia in the mid-20th century, they brought with them a deep passion for cured meats, aged cheeses, and rustic bread baking. The 'Conti Roll' became Perth's legendary sandwich staple.

At Joey Zaza's on 45 St Georges Terrace, we honor this heritage by importing authentic Italian cured meats—from prosciutto di Parma to mortadella with pistachio—while baking our crusty rolls fresh every morning right here in Perth.

Key Secrets to the Perfect Conti Roll:
1. Bread Texture: Crispy crust with a airy crumb that holds olive oil without becoming soggy.
2. The Meat Stack: Thinly shaved prosciutto, sopressa, and prosciuttino laid with precision.
3. The Pickled Acid: House-made Sicilian pickled eggplant and giardiniera to balance the rich fats.
4. Olive Tapenade: A vibrant olive blend pounded with extra virgin WA olive oil.`,
    category: "Food & Culture",
    author: "Joey Zaza",
    authorRole: "Founder & Head Chef",
    authorImage: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=200",
    publishedDate: "July 12, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=800",
    tags: ["Conti Roll", "Perth History", "Italian Food", "Nonna Secrets"]
  },
  {
    id: 'blog-2',
    title: "How to Host a Flawless Corporate Catering Event in Perth CBD",
    slug: "corporate-catering-tips-perth-cbd",
    excerpt: "A step-by-step guide for executive assistants and event planners seeking high-converting boardroom spreads that impress clients.",
    content: `Planning office catering in Perth CBD comes with unique challenges: strict dietary requirements, tight meeting schedules, and high client expectations.

Here are 5 tips from Joey Zaza's catering team:
- Calculate 1.5 to 2 roll halves per guest for lunch meetings.
- Always include at least 20% Gluten-Free & Vegetarian options.
- Choose bite-sized pre-cut platters to avoid messy hand-eating during presentations.
- Order morning coffee & cannoli boxes for earlier 10:00 AM workshops.`,
    category: "Catering Guide",
    author: "Maria Zaza",
    authorRole: "Catering Director",
    authorImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    publishedDate: "June 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    tags: ["Corporate Catering", "Perth CBD", "Event Planning"]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'ordering',
    question: "How does Online Pickup ordering work?",
    answer: "You can place an order directly through our website via Square integration! Select your pickup time (as fast as 15 mins), customize your sandwiches or coffee, pay online securely, and skip the queue when you arrive at 45 St Georges Tce."
  },
  {
    id: 'faq-2',
    category: 'catering',
    question: "What is the lead time for Corporate Catering orders?",
    answer: "For standard platter boxes, we require at least 24 hours advance notice. For large events (50+ guests) or custom hot pasta buffets, we recommend booking 48 hours in advance. Emergency same-day catering? Give our team a quick call on (08) 9325 1200 and we'll do our best!"
  },
  {
    id: 'faq-3',
    category: 'menu-dietary',
    question: "Do you offer Gluten-Free and Vegan options?",
    answer: "Yes! We offer artisan Gluten-Free ciabatta rolls baked in a separate environment, vegan eggplant/artichoke continental rolls, dairy-free dressings, and gluten-free salads."
  },
  {
    id: 'faq-4',
    category: 'location',
    question: "Where are you located and what are your opening hours?",
    answer: "We are located in the heart of Perth CBD at Ground Level, 45 St Georges Terrace, Perth WA 6000. Open Monday to Friday from 6:00 AM to 3:00 PM for breakfast, morning coffee, lunch, and corporate pickup."
  }
];

export const INITIAL_ANNOUNCEMENTS: StoreAnnouncement[] = [
  {
    id: 'ann-1',
    text: "🔥 NEW DISH: Hot Honey Sopressa & Stracciatella Schiacciata now available for online pickup!",
    active: true,
    type: 'special'
  },
  {
    id: 'ann-2',
    text: "💼 Corporate Catering Booking for Spring/Summer now open! Free delivery on orders over $250 in Perth CBD.",
    active: true,
    type: 'info'
  }
];

export const STORE_DETAILS = {
  name: "Joey Zaza's Famous Italian Kitchen",
  tagline: "Famous Italian Sandwich Bar, Coffee & Corporate Catering Perth",
  address: "Ground Level, 45 St Georges Terrace, Perth WA 6000",
  phone: "(08) 9325 1200",
  email: "ciao@joeyzazas.com.au",
  hours: [
    { days: "Monday - Friday", hours: "6:00 AM - 3:00 PM" },
    { days: "Saturday", hours: "7:00 AM - 2:00 PM" },
    { days: "Sunday & Public Holidays", hours: "Closed for Private Catering" }
  ],
  googleMapsUrl: "https://maps.google.com/?q=45+St+Georges+Terrace+Perth+WA+6000",
  instagram: "https://instagram.com/joeyzazas_perth",
  facebook: "https://facebook.com/joeyzazas_perth"
};

export const FEATURED_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: "Inside 45 St Georges Tce: Assembling The Godfather Conti Roll",
    description: "Watch Joey Zaza thinly slice 24-month aged Prosciutto di Parma, sopressa, and layering house-made Sicilian olive tapenade on fresh crusty Italian rolls baked daily in Perth.",
    duration: "1:45",
    category: 'behind-the-scenes',
    featured: true,
    views: "18.4K",
    posterImage: "https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&q=80&w=1000",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
  },
  {
    id: 'vid-2',
    title: "Nonna Zaza's 8-Hour Slow Cooked San Marzano Sugo",
    description: "Discover the secret behind Nonna's iconic meatball recipe. Pork and beef braised for 8 full hours with crushed Italian plum tomatoes, fresh basil, and bay leaves.",
    duration: "2:10",
    category: 'recipe-craft',
    featured: true,
    views: "24.1K",
    posterImage: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?auto=format&fit=crop&q=80&w=1000",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
  },
  {
    id: 'vid-3',
    title: "Perth CBD Morning Coffee & Fresh Ricotta Cannoli Rush",
    description: "From 6:00 AM onwards, watch our barista team pour single-origin WA roasted espresso while filling crispy cannoli shells with sweet cinnamon ricotta.",
    duration: "1:15",
    category: 'perth-vibe',
    featured: false,
    views: "12.8K",
    posterImage: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1000",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4"
  },
  {
    id: 'vid-4',
    title: "Corporate Catering Platter Rush: 200 Conti Rolls in 30 Mins",
    description: "Take a peek at our high-speed catering station as we package insulated Conti Roll platters and fresh fruit boxes for St Georges Terrace executive lunches.",
    duration: "2:30",
    category: 'catering',
    featured: false,
    views: "31.5K",
    posterImage: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1000",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4"
  }
];
