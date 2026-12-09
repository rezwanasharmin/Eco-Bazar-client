export interface CategoryItem {
  id: string;
  name: string;
  image: string;
  active?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  image: string;
  badge?: string;
  featured?: boolean;
}

export interface BlogPostItem {
  id: string;
  day: string;
  month: string;
  category: string;
  author: string;
  comments: number;
  title: string;
  image: string;
  active?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export const CATEGORIES: CategoryItem[] = [
  { id: "fresh-fruit", name: "Fresh Fruit", image: "/images/cat-fresh-fruit.png" },
  { id: "fresh-vegetables", name: "Fresh Vegetables", image: "/images/cat-fresh-vegetables.png", active: true },
  { id: "meat-fish", name: "Meat & Fish", image: "/images/cat-meat-fish.png" },
  { id: "snacks", name: "Snacks", image: "/images/cat-snacks.png" },
  { id: "beverages", name: "Beverages", image: "/images/cat-beverages.png" },
  { id: "beauty-health", name: "Beauty & Health", image: "/images/cat-beauty-health.png" },
  { id: "bread-bakery", name: "Bread & Bakery", image: "/images/cat-bread-bakery.png" },
  { id: "baking-needs", name: "Baking Needs", image: "/images/cat-baking-needs.png" },
  { id: "cooking", name: "Cooking", image: "/images/cat-cooking.png" },
  { id: "diabetic-food", name: "Diabetic Food", image: "/images/cat-diabetic-food.png" },
  { id: "dish-detergents", name: "Dish Detergents", image: "/images/cat-dish-detergents.png" },
  { id: "oil", name: "Oil", image: "/images/cat-oil.png" },
];

export const POPULAR_PRODUCTS: ProductItem[] = [
  { id: "pop-1", name: "Green Apple", price: 14.99, oldPrice: 20.99, rating: 4, image: "/images/prod-green-apple.png", badge: "Sale 50%" },
  { id: "pop-2", name: "Fresh Indian Malta", price: 20.00, rating: 4, image: "/images/prod-malta.png" },
  { id: "pop-3", name: "Chinese cabbage", price: 12.00, rating: 4, image: "/images/prod-chinese-cabbage.png", featured: true },
  { id: "pop-4", name: "Green Lettuce", price: 9.00, rating: 4, image: "/images/prod-green-lettuce.png" },
  { id: "pop-5", name: "Eggplant", price: 34.00, rating: 4, image: "/images/prod-eggplant.png" },
  { id: "pop-6", name: "Big Potatoes", price: 20.00, rating: 4, image: "/images/prod-potatoes.png" },
  { id: "pop-7", name: "Corn", price: 20.00, rating: 4, image: "/images/prod-corn.png" },
  { id: "pop-8", name: "Fresh Cauliflower", price: 12.00, rating: 4, image: "/images/prod-cauliflower.png" },
  { id: "pop-9", name: "Green Capsicum", price: 9.00, oldPrice: 20.99, rating: 4, image: "/images/prod-capsicum.png", badge: "Sale 50%" },
  { id: "pop-10", name: "Green Chili", price: 34.00, rating: 4, image: "/images/prod-green-chili.png" },
];

export const HOT_DEALS_ITEMS: ProductItem[] = [
  { id: "hd-1", name: "Chinese cabbage", price: 12.00, rating: 4, image: "/images/prod-chinese-cabbage.png" },
  { id: "hd-2", name: "Green Lettuce", price: 9.00, rating: 4, image: "/images/prod-green-lettuce.png" },
  { id: "hd-3", name: "Eggplant", price: 34.00, rating: 4, image: "/images/prod-eggplant.png" },
  { id: "hd-4", name: "Fresh Cauliflower", price: 12.00, rating: 4, image: "/images/prod-cauliflower.png" },
  { id: "hd-5", name: "Green Capsicum", price: 9.00, oldPrice: 20.99, rating: 4, image: "/images/prod-capsicum.png", badge: "Sale 50%" },
  { id: "hd-6", name: "Green Chili", price: 34.00, rating: 4, image: "/images/prod-green-chili.png" },
  { id: "hd-7", name: "Big Potatoes", price: 12.00, rating: 4, image: "/images/prod-potatoes.png" },
  { id: "hd-8", name: "Corn", price: 12.00, rating: 4, image: "/images/prod-corn.png" },
  { id: "hd-9", name: "Red Chili", price: 12.00, rating: 4, image: "/images/prod-red-chili.png" },
  { id: "hd-10", name: "Red Tomatoes", price: 9.00, oldPrice: 20.99, rating: 4, image: "/images/prod-red-tomatoes.png", badge: "Sale 50%" },
  { id: "hd-11", name: "Surjapur Mango", price: 34.00, rating: 4, image: "/images/prod-mango.png" },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  { id: "feat-1", name: "Green Apple", price: 14.99, oldPrice: 20.99, rating: 4, image: "/images/prod-green-apple.png", badge: "Sale 50%" },
  { id: "feat-2", name: "Fresh Indian Malta", price: 20.00, rating: 4, image: "/images/prod-malta.png" },
  { id: "feat-3", name: "Chinese cabbage", price: 12.00, rating: 4, image: "/images/prod-chinese-cabbage.png", featured: true },
  { id: "feat-4", name: "Green Lettuce", price: 9.00, rating: 4, image: "/images/prod-green-lettuce.png" },
  { id: "feat-5", name: "Eggplant", price: 34.00, rating: 4, image: "/images/prod-eggplant.png" },
];

export const LATEST_NEWS: BlogPostItem[] = [
  {
    id: "news-1",
    day: "18",
    month: "NOV",
    category: "Food",
    author: "By Admin",
    comments: 65,
    title: "Curabitur porttitor orci eget neque accumsan venenatis. Nunc fermentum.",
    image: "/images/news-1.png",
    active: true,
  },
  {
    id: "news-2",
    day: "29",
    month: "JAN",
    category: "Food",
    author: "By Admin",
    comments: 65,
    title: "Eget lobortis lorem lacinia. Vivamus pharetra semper,",
    image: "/images/news-2.png",
  },
  {
    id: "news-3",
    day: "21",
    month: "FEB",
    category: "Food",
    author: "By Admin",
    comments: 65,
    title: "Maecenas blandit risus elementum mauris malesuada.",
    image: "/images/news-3.png",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    quote:
      "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    name: "Robert Fox",
    role: "Customer",
    avatar: "/images/avatar-robert.png",
    rating: 5,
  },
  {
    id: "test-2",
    quote:
      "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    name: "Dianne Russell",
    role: "Customer",
    avatar: "/images/avatar-dianne.png",
    rating: 5,
  },
  {
    id: "test-3",
    quote:
      "Pellentesque eu nibh eget mauris congue mattis mattis nec tellus. Phasellus imperdiet elit eu magna dictum, bibendum cursus velit sodales. Donec sed neque eget",
    name: "Eleanor Pena",
    role: "Customer",
    avatar: "/images/avatar-eleanor.png",
    rating: 5,
  },
];

export const INSTAGRAM_IMAGES = [
  { id: "ig-1", src: "/images/insta-1.png", alt: "Fresh organic tomatoes", active: false },
  { id: "ig-2", src: "/images/insta-2.png", alt: "Organic green leaf", active: true },
  { id: "ig-3", src: "/images/insta-3.png", alt: "Fresh garden greens", active: false },
  { id: "ig-4", src: "/images/insta-4.png", alt: "Fresh bell peppers", active: false },
  { id: "ig-5", src: "/images/insta-5.png", alt: "Organic spinach leaves", active: false },
  { id: "ig-6", src: "/images/insta-6.png", alt: "Fresh citrus splash", active: false },
];
