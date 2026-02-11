import { Product } from '@/types';

export const products: Product[] = [
    {
        id: 1,
        title: 'Iphone 13 pro',
        description: 'Lorem ipsum dolor sit amet.',
        price: 1000,
        image: '/images/p6.png',
        category: 'mobile',
        rating: 5
    },
    {
        id: 2,
        title: 'Airpods',
        description: 'Lorem ipsum dolor sit amet.',
        price: 100,
        image: '/images/a1.png',
        category: 'audio',
        rating: 5
    },
    {
        id: 3,
        title: 'Laptop',
        description: 'Lorem ipsum dolor sit amet.',
        price: 200,
        image: '/images/laptop2.png',
        category: 'computer',
        rating: 5
    },
    {
        id: 4,
        title: 'Ipad',
        description: 'Lorem ipsum dolor sit amet.',
        price: 300,
        image: '/images/t1.png',
        category: 'tablet',
        rating: 5
    },
    {
        id: 5,
        title: 'Smart Watch',
        description: 'Lorem ipsum dolor sit amet.',
        price: 50.60,
        image: '/images/w1.png',
        category: 'wearable',
        rating: 5
    },
    {
        id: 6,
        title: 'PC Moniter',
        description: 'Lorem ipsum dolor sit amet.',
        price: 600,
        image: '/images/pcm1.png',
        category: 'computer',
        rating: 5
    },
    {
        id: 7,
        title: 'iPhone x',
        description: 'Lorem ipsum dolor sit amet.',
        price: 500,
        image: '/images/phone1.png',
        category: 'mobile',
        rating: 5
    },
    {
        id: 8,
        title: 'Headphone',
        description: 'Lorem ipsum dolor sit amet.',
        price: 60,
        image: '/images/h1.png',
        category: 'audio',
        rating: 5
    },
    {
        id: 9,
        title: 'Washing Machine',
        description: 'Lorem ipsum dolor sit amet.',
        price: 100.50,
        image: '/images/pr1.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 10,
        title: 'AC',
        description: 'Lorem ipsum dolor sit amet.',
        price: 500,
        image: '/images/pr2.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 11,
        title: 'Microwave Oven',
        description: 'Lorem ipsum dolor sit amet.',
        price: 200.30,
        image: '/images/pr3.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 12,
        title: 'Fridge',
        description: 'Lorem ipsum dolor sit amet.',
        price: 300,
        image: '/images/pr4.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 13,
        title: 'Fan',
        description: 'Lorem ipsum dolor sit amet.',
        price: 50.60,
        image: '/images/pr5.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 14,
        title: 'Fridge',
        description: 'Lorem ipsum dolor sit amet.',
        price: 1500,
        image: '/images/pr6.png',
        category: 'appliance',
        rating: 5
    },
    {
        id: 15,
        title: 'Gaming PC',
        description: 'Lorem ipsum dolor sit amet.',
        price: 500.60,
        image: '/images/pr7.png',
        category: 'computer',
        rating: 5
    },
    {
        id: 16,
        title: 'Monitor',
        description: 'Lorem ipsum dolor sit amet.',
        price: 250,
        image: '/images/pr8.png',
        category: 'computer',
        rating: 5
    },
    {
        id: 17,
        title: 'Smart Watch',
        description: 'Lorem ipsum dolor sit amet.',
        price: 30.20,
        image: '/images/pr9.png',
        category: 'wearable',
        rating: 5
    },
    {
        id: 18,
        title: 'Power Bank',
        description: 'Lorem ipsum dolor sit amet.',
        price: 100.50,
        image: '/images/pr10.png',
        category: 'accessory',
        rating: 5
    },
    {
        id: 19,
        title: 'Gaming Mouse',
        description: 'Lorem ipsum dolor sit amet.',
        price: 30,
        image: '/images/pr11.png',
        category: 'accessory',
        rating: 5
    },
    {
        id: 20,
        title: 'Joysticks',
        description: 'Lorem ipsum dolor sit amet.',
        price: 150,
        image: '/images/pr12.png',
        category: 'gaming',
        rating: 5
    }
];

export const categories = [
    'mobile',
    'audio',
    'computer',
    'tablet',
    'wearable',
    'appliance',
    'gaming',
    'accessory'
] as const;
