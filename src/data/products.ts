export type Color = {
  name: string;
  value: string;
  image: string;
};

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  isPopular?: boolean;
  image: string;
  colors: Color[];
  sizes: string[];
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Nike SB Dunk Low Pro",
    brand: "Nike",
    price: 129.99,
    originalPrice: 159.99,
    rating: 4.8,
    reviews: 342,
    category: "male",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1692620334806-37b011030393?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwcmVtaXVtJTIwc25lYWtlcnN8ZW58MHx8fHwxNzYzMTA0MTk0fDA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Black/White", value: "#000000", image: "https://images.unsplash.com/photo-1692620334806-37b011030393?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxwcmVtaXVtJTIwc25lYWtlcnN8ZW58MHx8fHwxNzYzMTA0MTk0fDA&ixlib=rb-4.1.0&q=85" },
      { name: "Blue", value: "#1E40AF", image: "https://images.unsplash.com/photo-1692620334814-9ebda2153f49?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxwcmVtaXVtJTIwc25lYWtlcnN8ZW58MHx8fHwxNzYzMTA0MTk0fDA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45", "46"],
    description: "Classic skateboarding shoe with premium materials and superior comfort."
  },
  {
    id: 2,
    name: "Air Jordan 1 Retro High",
    brand: "Nike",
    price: 179.99,
    rating: 4.9,
    reviews: 521,
    category: "male",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1587860591774-6602abb2e5ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHxzbmVha2VycyUyMGNsZWFuJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3NjMxMDQyMDB8MA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Chicago", value: "#DC2626", image: "https://images.unsplash.com/photo-1587860591774-6602abb2e5ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHxzbmVha2VycyUyMGNsZWFuJTIwYmFja2dyb3VuZHxlbnwwfHx8fDE3NjMxMDQyMDB8MA&ixlib=rb-4.1.0&q=85" },
      { name: "Black/White", value: "#000000", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45", "46"],
    description: "Iconic basketball shoe with timeless style and legendary comfort."
  },
  {
    id: 3,
    name: "Nike Air Force 1 '07",
    brand: "Nike",
    price: 119.99,
    rating: 4.7,
    reviews: 789,
    category: "female",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "White", value: "#FFFFFF", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85" },
      { name: "Black", value: "#000000", image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "The classic that defined street style with unmatched versatility."
  },
  {
    id: 4,
    name: "Casual White Sneaker",
    brand: "Reebok",
    price: 89.99,
    rating: 4.5,
    reviews: 234,
    category: "female",
    image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaG9lc3xlbnwwfHx8fDE3NjMxMDQyNDB8MA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "White", value: "#FFFFFF", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxjYXN1YWwlMjBzaG9lc3xlbnwwfHx8fDE3NjMxMDQyNDB8MA&ixlib=rb-4.1.0&q=85" },
      { name: "Cream", value: "#F5F5DC", image: "https://images.unsplash.com/photo-1649920566440-eb5678255340?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxjYXN1YWwlMjBzaG9lc3xlbnwwfHx8fDE3NjMxMDQyNDB8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "Minimalist design meets ultimate comfort for everyday wear."
  },
  {
    id: 5,
    name: "Athletic Running Shoe",
    brand: "Adidas",
    price: 139.99,
    rating: 4.6,
    reviews: 456,
    category: "male",
    isPopular: true,
    image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxydW5uaW5nJTIwc2hvZXN8ZW58MHx8fHwxNzYzMTA0MjQ3fDA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Gray", value: "#6B7280", image: "https://images.unsplash.com/photo-1562183241-b937e95585b6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHxydW5uaW5nJTIwc2hvZXN8ZW58MHx8fHwxNzYzMTA0MjQ3fDA&ixlib=rb-4.1.0&q=85" },
      { name: "Red", value: "#DC2626", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxydW5uaW5nJTIwc2hvZXN8ZW58MHx8fHwxNzYzMTA0MjQ3fDA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45", "46"],
    description: "High-performance running shoe with responsive cushioning."
  },
  {
    id: 6,
    name: "Nike Red Runner",
    brand: "Nike",
    price: 149.99,
    rating: 4.8,
    reviews: 612,
    category: "male",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxydW5uaW5nJTIwc2hvZXN8ZW58MHx8fHwxNzYzMTA0MjQ3fDA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Red", value: "#DC2626", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxydW5uaW5nJTIwc2hvZXN8ZW58MHx8fHwxNzYzMTA0MjQ3fDA&ixlib=rb-4.1.0&q=85" },
      { name: "Black", value: "#000000", image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45", "46"],
    description: "Bold design with cutting-edge technology for peak performance."
  },
  {
    id: 7,
    name: "Kids Sport Sneaker",
    brand: "Puma",
    price: 59.99,
    rating: 4.4,
    reviews: 178,
    category: "children",
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg",
    colors: [
      { name: "Blue", value: "#1E40AF", image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg" },
      { name: "Pink", value: "#EC4899", image: "https://images.pexels.com/photos/34703928/pexels-photo-34703928.jpeg" }
    ],
    sizes: ["28", "29", "30", "31", "32", "33", "34"],
    description: "Durable and comfortable sneakers designed for active kids."
  },
  {
    id: 8,
    name: "Athletic Performance Shoe",
    brand: "Adidas",
    price: 99.99,
    rating: 4.6,
    reviews: 367,
    category: "female",
    image: "https://images.pexels.com/photos/34703928/pexels-photo-34703928.jpeg",
    colors: [
      { name: "Multi", value: "#6366F1", image: "https://images.pexels.com/photos/34703928/pexels-photo-34703928.jpeg" }
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "Versatile athletic shoe perfect for training and casual wear."
  },
  {
    id: 9,
    name: "Professional Running Shoe",
    brand: "Nike",
    price: 159.99,
    rating: 4.9,
    reviews: 892,
    category: "male",
    isPopular: true,
    image: "https://images.pexels.com/photos/601177/pexels-photo-601177.jpeg",
    colors: [
      { name: "Orange", value: "#F97316", image: "https://images.pexels.com/photos/601177/pexels-photo-601177.jpeg" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45", "46"],
    description: "Professional-grade running shoe with maximum energy return."
  },
  {
    id: 10,
    name: "White Nike Runner",
    brand: "Nike",
    price: 109.99,
    rating: 4.5,
    reviews: 445,
    category: "female",
    image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "White/Red", value: "#FFFFFF", image: "https://images.unsplash.com/photo-1608667508764-33cf0726b13a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHw0fHxzbmVha2Vyc3xlbnwwfHx8fDE3NjMxMDQyMzR8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["36", "37", "38", "39", "40", "41"],
    description: "Clean, modern design with exceptional comfort for all-day wear."
  },
  {
    id: 11,
    name: "Sport Cream Sneaker",
    brand: "Fila",
    price: 79.99,
    rating: 4.3,
    reviews: 234,
    category: "male",
    image: "https://images.unsplash.com/photo-1649920566440-eb5678255340?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxjYXN1YWwlMjBzaG9lc3xlbnwwfHx8fDE3NjMxMDQyNDB8MA&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Cream", value: "#F5F5DC", image: "https://images.unsplash.com/photo-1649920566440-eb5678255340?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwzfHxjYXN1YWwlMjBzaG9lc3xlbnwwfHx8fDE3NjMxMDQyNDB8MA&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["40.5", "41", "42", "43", "44", "45"],
    description: "Retro-inspired design with modern comfort technology."
  },
  {
    id: 12,
    name: "Youth Athletic Shoe",
    brand: "Adidas",
    price: 69.99,
    rating: 4.4,
    reviews: 156,
    category: "children",
    image: "https://images.unsplash.com/photo-1760302318631-a8d342cd4951?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxhdGhsZXRpYyUyMHNob2VzfGVufDB8fHx8MTc2MzEwNDIyOHww&ixlib=rb-4.1.0&q=85",
    colors: [
      { name: "Multi", value: "#6366F1", image: "https://images.unsplash.com/photo-1760302318631-a8d342cd4951?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxhdGhsZXRpYyUyMHNob2VzfGVufDB8fHx8MTc2MzEwNDIyOHww&ixlib=rb-4.1.0&q=85" }
    ],
    sizes: ["32", "33", "34", "35", "36", "37"],
    description: "Supportive and flexible shoes for growing feet."
  }
];

export const brands = [
  { name: "NIKE", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
  { name: "ADIDAS", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
  { name: "PUMA", logo: "https://upload.wikimedia.org/wikipedia/commons/4/49/Puma_logo.svg" },
  { name: "REEBOK", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Reebok_logo.svg" },
  { name: "FILA", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Fila_logo.svg" },
];