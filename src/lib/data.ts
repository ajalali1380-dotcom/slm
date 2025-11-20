import type { Product, Category, Order } from './types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'زعفران سرگل ممتاز',
    description: 'زعفران درجه یک قائنات، مناسب برای مصارف خانگی و رستوران‌ها. عطر و طعم بی‌نظیر.',
    price: 150000,
    originalPrice: 180000,
    images: ['1', '2', '3'],
    category: 'ادویه و چاشنی',
    brand: 'زعفران ایران',
    stock: 50,
    rating: 4.8,
    reviewCount: 120,
    variants: {
      size: ['۱ مثقال', 'نیم مثقال'],
    },
  },
  {
    id: '2',
    name: 'کفش چرم دست‌دوز تبریز',
    description: 'کفش مردانه تمام چرم طبیعی، دست‌دوز و با کیفیت بی‌نظیر. طراحی کلاسیک و راحت.',
    price: 2500000,
    images: ['4', '5', '6'],
    category: 'پوشاک',
    brand: 'چرم تبریز',
    stock: 25,
    rating: 4.9,
    reviewCount: 85,
    variants: {
      size: ['۴۰', '۴۱', '۴۲', '۴۳', '۴۴'],
      color: [
        { name: 'مشکی', hex: '#000000' },
        { name: 'قهوه‌ای', hex: '#654321' },
      ],
    },
  },
  {
    id: '3',
    name: 'ترمه ابریشم یزد',
    description: 'رومیزی ترمه ۱۰۰٪ ابریشم، با طرح‌های سنتی و رنگ‌های گیاهی. زیبایی و اصالت را به خانه خود بیاورید.',
    price: 850000,
    images: ['7', '8', '9'],
    category: 'صنایع دستی',
    brand: 'ترمه یزد',
    stock: 100,
    rating: 4.7,
    reviewCount: 210,
  },
  {
    id: '4',
    name: 'پسته اکبری رفسنجان',
    description: 'پسته درجه یک اکبری، خندان و تازه. بسته‌بندی شده در محیط کاملا بهداشتی.',
    price: 750000,
    images: ['10', '11', '12'],
    category: 'خشکبار',
    brand: 'خشکبار رفسنجان',
    stock: 200,
    rating: 4.9,
    reviewCount: 450,
    variants: {
      size: ['۱ کیلوگرم', '۵۰۰ گرم'],
    },
  },
];

export const mockCategories: Category[] = [
    { id: '1', name: 'صنایع دستی', image: '13' },
    { id: '2', name: 'پوشاک', image: '14' },
    { id: '3', name: 'خشکبار', image: '10' },
    { id: '4', name: 'ادویه و چاشنی', image: '1' },
];

export const mockOrders: Order[] = [
    {
        id: 'IM-1001',
        customerId: 'C-001',
        customerName: 'علی رضایی',
        customerEmail: 'customer1@example.com',
        customerPhone: '+1234567890',
        date: new Date(new Date().setDate(new Date().getDate() - 1)).toISOString(),
        total: 1000000,
        status: 'processing',
        items: [
            { productId: '1', productName: 'زعفران سرگل ممتاز', quantity: 2, price: 150000 },
            { productId: '3', productName: 'ترمه ابریشم یزد', quantity: 1, price: 700000 },
        ],
    },
    {
        id: 'IM-1002',
        customerId: 'C-002',
        customerName: 'مریم احمدی',
        customerEmail: 'customer2@example.com',
        customerPhone: '+1234567890',
        date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
        total: 2500000,
        status: 'shipped',
        items: [
            { productId: '2', productName: 'کفش چرم دست‌دوز تبریز', quantity: 1, price: 2500000 },
        ],
    },
    {
        id: 'IM-1003',
        customerId: 'C-003',
        customerName: 'حسین محمدی',
        customerEmail: 'customer3@example.com',
        customerPhone: '+1234567890',
        date: new Date(new Date().setDate(new Date().getDate() - 3)).toISOString(),
        total: 750000,
        status: 'delivered',
        items: [
            { productId: '4', productName: 'پسته اکبری رفسنجان', quantity: 1, price: 750000 },
        ],
    },
    {
        id: 'IM-1004',
        customerId: 'C-004',
        customerName: 'فاطمه کریمی',
        customerEmail: 'customer4@example.com',
        customerPhone: '+1234567890',
        date: new Date().toISOString(),
        total: 150000,
        status: 'pending',
        items: [
            { productId: '1', productName: 'زعفران سرگل ممتاز', quantity: 1, price: 150000 },
        ],
    },
];
