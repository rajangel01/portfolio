// src/api/ProjectList.js
export const formatCurrency = (cents, currencyInfo = { code: 'USD', symbol: '$' }) => {
  if (!cents || cents === 0) return `${currencyInfo.symbol}0.00`;
  const dollars = (cents / 100).toFixed(2);
  return `${currencyInfo.symbol}${dollars}`;
};

// Stub functions to fix build errors
export const getProducts = async (params = {}) => {
  return {
    products: [
      {
        id: '1',
        title: 'Free Test Series',
        title2: 'A complete full stack project, developed for learning and exploring tech skills, but hosted using a domain so that I can learn hosting and my project can help to some other people also.',
        image: 'https://appx-wsb-gcp-mcdn.akamai.net.in/test_series/2023-02-28-0.3197840064313142.jpeg',
        variants: [
          {
            id: 'v1',
            price_in_cents: 2999,
            sale_price_in_cents: null,
            inventory_quantity: 10,
            title: 'A complete full stack project, developed for learning and exploring tech skills, but hosted using a domain so that I can learn hosting and my project can help to some other people also.'
          }
        ]
      },{
        id: '2',
        title: 'Blockchain-Based Voting System with Biometric Authentication',
        title2: 'A secure digital voting system that uses blockchain technology to store votes in a tamper-proof and transparent way, combined with biometric authentication (like fingerprint or face recognition) to ensure that only authorized users can vote and that each person votes only once.',
        image: 'https://electionbuddy.com/wp-content/uploads/2022/01/Voting-image-6-scaled.jpg',
         variants: [
          {
            id: 'v2',
            price_in_cents: 2999,
            sale_price_in_cents: null,
            inventory_quantity: 10,
            title: '.'
          }
        ]
      },{
        id: '3',
        title: 'Library Management System',
        title2: 'Developed a Library Management System to automate book management and user records. The system allows users to search books, issue/return them, and helps admins manage inventory efficiently. It includes features like CRUD operations, user management. Built using MERN stack, it improves data handling and reduces manual work.',
        image: 'https://4.imimg.com/data4/DB/QV/MY-29214035/library-management-system-500x500.jpg',
         variants: [
          {
            id: 'v3',
            price_in_cents: 2999,
            sale_price_in_cents: null,
            inventory_quantity: 10,
            title: '  '
          }
        ]
      }
    ]
  };
};

export const getProductQuantities = async (params = {}) => {
  return {
    variants: []
  };
};

export const getProduct = async (id) => {
  return {
    id,
    title: 'Placeholder Product Detail',
    subtitle: 'Product subtitle',
    description: '<p>Product description HTML</p>',
    images: [
      {
        url: 'https://via.placeholder.com/800x800'
      }
    ],
    variants: [
      {
        id: 'v1',
        price_in_cents: 2999,
        sale_price_in_cents: null,
        price_formatted: '$29.99',
        sale_price_formatted: null,
        inventory_quantity: 10,
        manage_inventory: true,
        title: 'Default'
      }
    ],
    purchasable: true,
    ribbon_text: null,
    additional_info: []
  };
};

export const initializeCheckout = async (checkoutData) => {
  // Stub checkout redirect
  return {
    url: 'https://example.com/checkout-success' // Replace with real checkout URL
  };
};

