import cappuccino from '@/assets/coffee-cappuccino.jpg';
import coldbrew from '@/assets/coffee-coldbrew.jpg';
import espresso from '@/assets/coffee-espresso.jpg';
import croissant from '@/assets/pastry-croissant.jpg';
import matcha from '@/assets/coffee-matcha.jpg';
import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Classic Cappuccino',
    description: 'Rich espresso topped with velvety steamed milk and a perfect layer of foam.',
    price: 4.50,
    image: cappuccino,
    category: 'hot',
    ingredients: ['Espresso', 'Steamed Milk', 'Milk Foam'],
    sizes: [
      { name: 'Small', price: 4.50 },
      { name: 'Medium', price: 5.50 },
      { name: 'Large', price: 6.50 },
    ],
    inStock: true,
    stockQuantity: 100,
  },
  {
    id: '2',
    name: 'Cold Brew',
    description: 'Smooth, bold coffee steeped for 20 hours for the perfect cold extraction.',
    price: 5.00,
    image: coldbrew,
    category: 'cold',
    ingredients: ['Cold Brew Coffee', 'Ice'],
    sizes: [
      { name: 'Regular', price: 5.00 },
      { name: 'Large', price: 6.00 },
    ],
    inStock: true,
    stockQuantity: 80,
  },
  {
    id: '3',
    name: 'Espresso Shot',
    description: 'Intense, aromatic espresso with a beautiful golden crema.',
    price: 3.00,
    image: espresso,
    category: 'hot',
    ingredients: ['Espresso'],
    sizes: [
      { name: 'Single', price: 3.00 },
      { name: 'Double', price: 4.50 },
    ],
    inStock: true,
    stockQuantity: 150,
  },
  {
    id: '4',
    name: 'Chocolate Croissant',
    description: 'Buttery, flaky croissant filled with rich dark chocolate.',
    price: 4.00,
    image: croissant,
    category: 'snacks',
    ingredients: ['Flour', 'Butter', 'Dark Chocolate', 'Sugar'],
    inStock: true,
    stockQuantity: 25,
  },
  {
    id: '5',
    name: 'Matcha Latte',
    description: 'Ceremonial grade matcha whisked with oat milk for a creamy, earthy delight.',
    price: 5.50,
    image: matcha,
    category: 'hot',
    ingredients: ['Matcha', 'Oat Milk'],
    sizes: [
      { name: 'Small', price: 5.50 },
      { name: 'Medium', price: 6.50 },
      { name: 'Large', price: 7.50 },
    ],
    isVegan: true,
    inStock: true,
    stockQuantity: 60,
  },
  {
    id: '6',
    name: 'Iced Oat Latte',
    description: 'Creamy oat milk combined with espresso over ice. Plant-based perfection.',
    price: 5.50,
    image: coldbrew,
    category: 'cold',
    ingredients: ['Espresso', 'Oat Milk', 'Ice'],
    sizes: [
      { name: 'Regular', price: 5.50 },
      { name: 'Large', price: 6.50 },
    ],
    isVegan: true,
    inStock: true,
    stockQuantity: 70,
  },
];

export const categories = [
  { id: 'hot', name: 'Hot Drinks', icon: '☕' },
  { id: 'cold', name: 'Cold Drinks', icon: '🧊' },
  { id: 'snacks', name: 'Snacks', icon: '🥐' },
  { id: 'vegan', name: 'Vegan', icon: '🌱' },
];
