/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Aren Sugar 200 ML',
    description: 'Kopi susu gula aren khas dengan perpaduan espresso, susu segar, dan gula aren pilihan.',
    price: 15000,
    image: '/images/NGOPIIN200ML.jpeg',
    category: 'Coffee',
  },
  {
    id: '2',
    name: 'Aren Sugar 1L',
    description: 'Susu steam dengan sirup vanilla, espresso, dan saus karamel di atasnya.',
    price: 75000,
    image: '/images/kopi-botol-1l.jpeg',
    category: 'Coffee',
  },
  {
    id: '3',
    name: 'KOPIIN',
    description: 'Waktunya untuk minum kopi! Kopi premium dengan cita rasa autentik dan berkualitas tinggi.',
    price: 25000,
    image: '/images/ngupiin.png',
    category: 'Coffee',
  },
];