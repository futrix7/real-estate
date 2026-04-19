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
  type: string;
  status: string;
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
  };
  rooms: number;
  livingArea: number;
  lotSize: number;
  garage: number;
  pool: boolean;
  gym: boolean;
  security: boolean;
  garden: boolean;
}

let cachedData: Property[] | null = null;

export async function getProperties(): Promise<Property[]> {
  if (cachedData) return cachedData;

  try {
    const response = await fetch('/data.json');
    const data = await response.json();
    cachedData = data.properties;
    return cachedData || [];
  } catch (error) {
    console.error('Failed to fetch properties:', error);
    return [];
  }
}

export async function getPropertyById(id: number): Promise<Property | undefined> {
  const properties = await getProperties();
  return properties.find(p => p.id === id);
}

export async function getPropertiesByType(type: string): Promise<Property[]> {
  const properties = await getProperties();
  return properties.filter(p => p.type === type);
}

export async function getPropertiesByStatus(status: string): Promise<Property[]> {
  const properties = await getProperties();
  return properties.filter(p => p.status === status);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price);
}
