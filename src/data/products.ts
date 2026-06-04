export interface Product {
  id: string;
  name: string;
  price: number;
  weight: string;
  image: string;
  description: string;
  longDescription?: string;
  ingredients?: string[];
  category: string;
}

export const DUMMY_CAKES: Product[] = [
  {
    id: '1',
    name: 'Chocolate Truffle Dream',
    price: 1200,
    weight: '1.5 lbs',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Rich, moist chocolate layers smothered in silky truffle ganache.',
    longDescription: 'Our signature Chocolate Truffle Dream is the ultimate indulgence for chocolate lovers. Three layers of incredibly moist, dense chocolate cake are enveloped in a luxuriously smooth Belgian dark chocolate truffle ganache. Finished with chocolate curls and a dusting of premium cocoa powder.',
    ingredients: ['Belgian Dark Chocolate', 'Dutch-processed Cocoa', 'Madagascar Vanilla', 'Organic Flour', 'Free-range Eggs'],
    category: 'Signature',
  },
  {
    id: '2',
    name: 'Strawberry Bliss',
    price: 1000,
    weight: '1 lb',
    image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Fresh strawberries and light whipped cream layered in soft sponge.',
    longDescription: 'A light and refreshing classic. Delicate, airy vanilla sponge cake is layered with farm-fresh strawberries and mildly sweetened, hand-whipped cream. It’s the perfect cake for afternoon teas and summer birthdays.',
    ingredients: ['Fresh Strawberries', 'Heavy Whipping Cream', 'Vanilla Bean Paste', 'Organic Cake Flour'],
    category: 'Classic',
  },
  {
    id: '3',
    name: 'Elegant Wedding Tier',
    price: 5500,
    weight: '5 lbs',
    image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'A beautiful multi-tiered vanilla sponge decorated with fondant flowers.',
    longDescription: 'Make your special day unforgettable with our Elegant Wedding Tier. A majestic two-tier cake featuring our classic Madagascar vanilla bean sponge, filled with white chocolate Swiss meringue buttercream, and delicately covered in smooth, pearl-white fondant with handcrafted sugar flowers.',
    ingredients: ['White Chocolate', 'Swiss Meringue', 'Madagascar Vanilla Beans', 'Premium Fondant'],
    category: 'Wedding',
  },
  {
    id: '4',
    name: 'Classic Vanilla Bean',
    price: 800,
    weight: '1 lb',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Simple, elegant vanilla cake made with real Madagascar vanilla beans.',
    longDescription: 'Sometimes simple is best. This cake highlights the warm, floral notes of pure Madagascar vanilla beans. A buttery, tender crumb is paired with our signature vanilla buttercream. Perfect for any occasion.',
    ingredients: ['Madagascar Vanilla Beans', 'European Style Butter', 'Organic Sugar', 'Cake Flour'],
    category: 'Classic',
  },
];
