
import { Product, LookbookItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Atelier Merino Polo',
    price: 245,
    category: 'Tops',
    image: 'https://picsum.photos/id/22/800/1000',
    description: 'Fine-gauge Italian merino wool with a seamless collar construction. Designed for the transition from the course to the city.',
    colors: ['Obsidian', 'Bone', 'Sage']
  },
  {
    id: '2',
    name: 'Technical Trouser 01',
    price: 320,
    category: 'Bottoms',
    image: 'https://picsum.photos/id/64/800/1000',
    description: 'A refined silhouette crafted from Japanese water-repellent stretch fabric. Minimalist detailing with internal hidden pockets.',
    colors: ['Stone', 'Midnight']
  },
  {
    id: '3',
    name: 'Silk-Blend Base Layer',
    price: 185,
    category: 'Tops',
    image: 'https://picsum.photos/id/103/800/1000',
    description: 'Ultra-lightweight moisture-wicking silk blend. Exceptional breathability for the warm-season athlete.',
    colors: ['Ivory', 'Slate']
  },
  {
    id: '4',
    name: 'Signature Cashmere Vest',
    price: 450,
    category: 'Outerwear',
    image: 'https://picsum.photos/id/106/800/1000',
    description: 'Sustainably sourced Grade-A cashmere. Ribbed detailing and a tailored fit for cooler morning rounds.',
    colors: ['Taupe', 'Carbon']
  },
  {
    id: '5',
    name: 'Performance Knit Skirt',
    price: 210,
    category: 'Women',
    image: 'https://picsum.photos/id/129/800/1000',
    description: 'High-density knit with built-in compression shorts. Elegant pleating that maintains structure through 18 holes.',
    colors: ['Forest', 'Cream']
  },
  {
    id: '6',
    name: 'Minimalist Wind Jacket',
    price: 380,
    category: 'Outerwear',
    image: 'https://picsum.photos/id/157/800/1000',
    description: 'Featherlight shell with a matte finish. Completely windproof and treated with PFC-free DWR.',
    colors: ['Black', 'Oyster']
  }
];

export const LOOKBOOK: LookbookItem[] = [
  {
    id: 'l1',
    image: 'https://picsum.photos/id/351/1200/1600',
    title: 'The Dawn Collection',
    description: 'Morning shadows and the silence of the green.'
  },
  {
    id: 'l2',
    image: 'https://picsum.photos/id/353/1200/1600',
    title: 'Architectural Form',
    description: 'Precision in movement, elegance in rest.'
  },
  {
    id: 'l3',
    image: 'https://picsum.photos/id/357/1200/1600',
    title: 'Elemental Textures',
    description: 'Honoring the materials that define the modern golfer.'
  }
];
