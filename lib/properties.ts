export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  pricePerSqft: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  type: 'house' | 'apartment' | 'villa' | 'plot' | 'commercial';
  status: 'for-sale' | 'for-rent';
  description: string;
  features: string[];
  yearBuilt: number;
  parking: number;
  propertyTax: number;
  hoaFee: number;
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
  images: string[];
  rooms: number;
  livingArea: number;
  lotSize: number;
  garage: number;
  pool: boolean;
  gym: boolean;
  security: boolean;
  garden: boolean;
}

export const properties: Property[] = [
  {
    id: 1,
    title: 'Luxury Gated Community Villa',
    location: 'Palm Springs Estate, Beverly Hills, CA',
    price: 4500000,
    pricePerSqft: 1000,
    beds: 5,
    baths: 4,
    sqft: 4500,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
    type: 'villa',
    status: 'for-sale',
    description: 'Stunning luxury villa in prestigious gated community with premium amenities and breathtaking views.',
    features: ['Swimming Pool', 'Home Theater', 'Smart Home', 'Garage', 'Garden', 'Security System', 'Wine Cellar', 'Sauna'],
    yearBuilt: 2018,
    parking: 4,
    propertyTax: 45000,
    hoaFee: 2500,
    agent: {
      name: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 5,
    livingArea: 4500,
    lotSize: 8000,
    garage: 4,
    pool: true,
    gym: true,
    security: true,
    garden: true,
  },
  {
    id: 2,
    title: 'Modern Gated Villa with Pool',
    location: 'Sunset Gardens, Los Angeles, CA',
    price: 3200000,
    pricePerSqft: 842,
    beds: 4,
    baths: 3,
    sqft: 3800,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    type: 'villa',
    status: 'for-sale',
    description: 'Modern villa with contemporary design and luxury finishes in exclusive gated community.',
    features: ['Pool', 'Gym', 'Spa', 'Wine Cellar', 'Rooftop Terrace', 'Elevator', 'Smart Home', 'Security'],
    yearBuilt: 2020,
    parking: 3,
    propertyTax: 32000,
    hoaFee: 2000,
    agent: {
      name: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      email: 'sarah@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 4,
    livingArea: 3800,
    lotSize: 6500,
    garage: 3,
    pool: true,
    gym: true,
    security: true,
    garden: true,
  },
  {
    id: 3,
    title: 'Premium Open Plot',
    location: 'Green Valley, San Diego, CA',
    price: 850000,
    pricePerSqft: 100,
    beds: 0,
    baths: 0,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    type: 'plot',
    status: 'for-sale',
    description: 'Prime location open plot perfect for your dream home with clear title and utilities available.',
    features: ['Corner Plot', 'Clear Title', 'Utilities Available', 'Flat Terrain', 'Good Connectivity', 'Near Schools'],
    yearBuilt: 0,
    parking: 0,
    propertyTax: 8500,
    hoaFee: 0,
    agent: {
      name: 'Mike Davis',
      phone: '+1 (555) 345-6789',
      email: 'mike@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 0,
    livingArea: 0,
    lotSize: 8500,
    garage: 0,
    pool: false,
    gym: false,
    security: false,
    garden: false,
  },
  {
    id: 4,
    title: 'Gated Community House',
    location: 'Royal Palms, Miami, FL',
    price: 2800000,
    pricePerSqft: 800,
    beds: 4,
    baths: 3,
    sqft: 3500,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
    type: 'house',
    status: 'for-sale',
    description: 'Beautiful house in exclusive gated community with resort-style amenities and 24/7 security.',
    features: ['Pool', 'Tennis Court', 'Golf Course', 'Security', 'Clubhouse', 'Parking', 'Gym', 'Spa'],
    yearBuilt: 2019,
    parking: 3,
    propertyTax: 28000,
    hoaFee: 1800,
    agent: {
      name: 'Emily Wilson',
      phone: '+1 (555) 456-7890',
      email: 'emily@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 4,
    livingArea: 3500,
    lotSize: 6000,
    garage: 3,
    pool: true,
    gym: true,
    security: true,
    garden: true,
  },
  {
    id: 5,
    title: 'Residential Open Plot',
    location: 'Hillside Acres, Austin, TX',
    price: 650000,
    pricePerSqft: 105,
    beds: 0,
    baths: 0,
    sqft: 6200,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    type: 'plot',
    status: 'for-sale',
    description: 'Spacious residential plot in growing neighborhood with excellent connectivity.',
    features: ['Residential Zone', 'Good Schools', 'Parks Nearby', 'Shopping Center', 'Highway Access', 'Clear Title'],
    yearBuilt: 0,
    parking: 0,
    propertyTax: 6500,
    hoaFee: 0,
    agent: {
      name: 'Robert Brown',
      phone: '+1 (555) 567-8901',
      email: 'robert@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 0,
    livingArea: 0,
    lotSize: 6200,
    garage: 0,
    pool: false,
    gym: false,
    security: false,
    garden: false,
  },
  {
    id: 6,
    title: 'Luxury Villa in Gated Estate',
    location: 'Paradise Valley, Phoenix, AZ',
    price: 5200000,
    pricePerSqft: 897,
    beds: 6,
    baths: 5,
    sqft: 5800,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
    type: 'villa',
    status: 'for-sale',
    description: 'Exceptional luxury villa with world-class amenities, stunning views, and premium finishes.',
    features: ['Infinity Pool', 'Home Cinema', 'Wine Room', 'Sauna', 'Gym', 'Guest House', 'Smart Home', 'Security'],
    yearBuilt: 2021,
    parking: 5,
    propertyTax: 52000,
    hoaFee: 3000,
    agent: {
      name: 'Lisa Anderson',
      phone: '+1 (555) 678-9012',
      email: 'lisa@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 6,
    livingArea: 5800,
    lotSize: 10000,
    garage: 5,
    pool: true,
    gym: true,
    security: true,
    garden: true,
  },
  {
    id: 7,
    title: 'Modern Apartment Downtown',
    location: 'Downtown Manhattan, New York, NY',
    price: 1500000,
    pricePerSqft: 1500,
    beds: 3,
    baths: 2,
    sqft: 1000,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    type: 'apartment',
    status: 'for-sale',
    description: 'Stunning modern apartment with floor-to-ceiling windows and city views.',
    features: ['Gym', 'Concierge', 'Rooftop Terrace', 'Smart Home', 'Parking', 'Security', 'Doorman', 'Lounge'],
    yearBuilt: 2022,
    parking: 1,
    propertyTax: 15000,
    hoaFee: 1200,
    agent: {
      name: 'David Martinez',
      phone: '+1 (555) 789-0123',
      email: 'david@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 3,
    livingArea: 1000,
    lotSize: 1000,
    garage: 1,
    pool: false,
    gym: true,
    security: true,
    garden: false,
  },
  {
    id: 8,
    title: 'Commercial Office Space',
    location: 'Business District, Chicago, IL',
    price: 2500000,
    pricePerSqft: 500,
    beds: 0,
    baths: 4,
    sqft: 5000,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    type: 'commercial',
    status: 'for-sale',
    description: 'Prime commercial office space in business district with excellent visibility.',
    features: ['Parking', 'Security', 'Conference Rooms', 'Elevator', 'Restrooms', 'Kitchenette', 'High Speed Internet', 'HVAC'],
    yearBuilt: 2015,
    parking: 20,
    propertyTax: 25000,
    hoaFee: 0,
    agent: {
      name: 'Jennifer Lee',
      phone: '+1 (555) 890-1234',
      email: 'jennifer@luxehomes.com',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
    },
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    ],
    rooms: 0,
    livingArea: 5000,
    lotSize: 5000,
    garage: 20,
    pool: false,
    gym: false,
    security: true,
    garden: false,
  },
];

export function getPropertyById(id: number): Property | undefined {
  return properties.find(p => p.id === id);
}

export function getPropertiesByType(type: string): Property[] {
  return properties.filter(p => p.type === type);
}

export function getPropertiesByStatus(status: string): Property[] {
  return properties.filter(p => p.status === status);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}
