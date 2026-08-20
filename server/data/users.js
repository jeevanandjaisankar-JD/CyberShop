const users = [
  {
    name: 'CyberShop Admin',
    email: 'admin@cybershop.io',
    password: 'password123',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    shippingAddress: {
      street: '101 Cyberpunk Alley',
      city: 'Neo-Tokyo',
      state: 'Kanto',
      postalCode: '100-0001',
      country: 'Japan',
    },
  },
  {
    name: 'Alex Vance',
    email: 'customer@cybershop.io',
    password: 'password123',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    shippingAddress: {
      street: '77 Silicon Boulevard',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      country: 'USA',
    },
  },
];

export default users;
