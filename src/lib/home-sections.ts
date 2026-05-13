import type { Category } from "@/types/product";

export type ShowcaseItem = {
  name: string;
  image: string;
};

export const showcaseCategories: Category[] = [
  "Living Room",
  "Bedroom",
  "Dining",
  "Office",
  "Outdoor",
  "Storage",
  "Decor",
  "Lighting",
];

export const subcategoryShowcases: Record<Category, ShowcaseItem[]> = {
  "Living Room": [
    { name: "Sofas", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=700&auto=format&fit=crop" },
    { name: "Recliners", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=700&auto=format&fit=crop" },
    { name: "Coffee Tables", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?q=80&w=700&auto=format&fit=crop" },
    { name: "TV Units", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=700&auto=format&fit=crop" },
  ],
  Bedroom: [
    { name: "Beds", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=700&auto=format&fit=crop" },
    { name: "Mattresses", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=700&auto=format&fit=crop" },
    { name: "Wardrobes", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=700&auto=format&fit=crop" },
    { name: "Bedside Tables", image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=700&auto=format&fit=crop" },
  ],
  Dining: [
    { name: "Dining Tables", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=700&auto=format&fit=crop" },
    { name: "Dining Chairs", image: "https://images.unsplash.com/photo-1604578762246-41134e37f9cc?q=80&w=700&auto=format&fit=crop" },
    { name: "Bar Cabinets", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=700&auto=format&fit=crop" },
    { name: "Crockery Units", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=700&auto=format&fit=crop" },
  ],
  Office: [
    { name: "Study Desks", image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=700&auto=format&fit=crop" },
    { name: "Office Chairs", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=700&auto=format&fit=crop" },
    { name: "Bookshelves", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=700&auto=format&fit=crop" },
    { name: "Workstations", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=700&auto=format&fit=crop" },
  ],
  Outdoor: [
    { name: "Patio Sets", image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=600&auto=format&fit=crop" },
    { name: "Garden Chairs", image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=600&auto=format&fit=crop" },
    { name: "Balcony Tables", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=600&auto=format&fit=crop" },
    { name: "Outdoor Loungers", image: "https://images.unsplash.com/photo-1617104678098-de229db51175?q=80&w=600&auto=format&fit=crop" },
    { name: "Swing Chairs", image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600&auto=format&fit=crop" },
  ],
  Storage: [
    { name: "Wardrobes", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=700&auto=format&fit=crop" },
    { name: "Shoe Racks", image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=700&auto=format&fit=crop" },
    { name: "Cabinets", image: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=700&auto=format&fit=crop" },
    { name: "Wall Shelves", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=700&auto=format&fit=crop" },
    { name: "Bookcases", image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=600&auto=format&fit=crop" },
  ],
  Decor: [
    { name: "Mirrors", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=700&auto=format&fit=crop" },
    { name: "Rugs", image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=700&auto=format&fit=crop" },
    { name: "Wall Art", image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=700&auto=format&fit=crop" },
    { name: "Cushions", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=700&auto=format&fit=crop" },
    { name: "Planters", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?q=80&w=600&auto=format&fit=crop" },
  ],
  Lighting: [
    { name: "Floor Lamps", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=700&auto=format&fit=crop" },
    { name: "Table Lamps", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=700&auto=format&fit=crop" },
    { name: "Pendant Lights", image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?q=80&w=700&auto=format&fit=crop" },
    { name: "Wall Lights", image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=700&auto=format&fit=crop" },
    { name: "Chandeliers", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=600&auto=format&fit=crop" },
  ],
};

export const testimonials = [
  {
    name: "Syam Kumar",
    role: "Interior Stylist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
    text: "The furniture collection at Blitz Furniture is truly unique. I love how they blend practical comfort with modern luxury. The finish and build quality are worth every rupee.",
  },
  {
    name: "shivaguru",
    role: "Verified Buyer",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
    text: "I ordered a sofa set and a coffee table for our living room. Delivery was incredibly fast, the packaging felt premium, and the pieces changed the whole room.",
  },
  {
    name: "tilak",
    role: "Creative Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
    text: "As someone who appreciates fine design, I am impressed by the curation here. The website is smooth, and the product photography makes it easy to choose the right piece.",
  },
  {
    name: "Meenakshi S.",
    role: "Verified Buyer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
    text: "Blitz Furniture has a lovely selection of decor and storage pieces. I found the perfect TV unit for my hall, and customer support was very helpful with my queries.",
  },
  {
    name: "Vignesh P.",
    role: "Tech Lead",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces",
    text: "The shopping experience is top-notch. I love the minimalist UI and how easy it is to compare furniture for different rooms. Checkout was smooth and the products feel solid.",
  },
];
