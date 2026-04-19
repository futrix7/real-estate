import { Bed, Bath, Square, MapPin, Heart, Share2 } from 'lucide-react';
import Link from 'next/link';

const allProperties = [
  {
    id: 1,
    title: 'Luxury Gated Community Villa',
    location: 'Palm Springs Estate, Beverly Hills',
    price: '$4,500,000',
    beds: 5,
    baths: 4,
    sqft: '4,500',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop',
    type: 'Gated Community',
  },
  {
    id: 2,
    title: 'Modern Gated Villa with Pool',
    location: 'Sunset Gardens, Los Angeles',
    price: '$3,200,000',
    beds: 4,
    baths: 3,
    sqft: '3,800',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    type: 'Gated Community',
  },
  {
    id: 3,
    title: 'Premium Open Plot',
    location: 'Green Valley, San Diego',
    price: '$850,000',
    beds: 0,
    baths: 0,
    sqft: '8,500',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    type: 'Open Plot',
  },
  {
    id: 4,
    title: 'Gated Community House',
    location: 'Royal Palms, Miami',
    price: '$2,800,000',
    beds: 4,
    baths: 3,
    sqft: '3,500',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=800&auto=format&fit=crop',
    type: 'Gated Community',
  },
  {
    id: 5,
    title: 'Residential Open Plot',
    location: 'Hillside Acres, Austin',
    price: '$650,000',
    beds: 0,
    baths: 0,
    sqft: '6,200',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    type: 'Open Plot',
  },
  {
    id: 6,
    title: 'Luxury Villa in Gated Estate',
    location: 'Paradise Valley, Phoenix',
    price: '$5,200,000',
    beds: 6,
    baths: 5,
    sqft: '5,800',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop',
    type: 'Gated Community',
  },
];

export default function PropertiesPage() {
  return (
    <main className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">All Properties</h1>
          <p className="text-gray-600">Browse our complete collection of premium properties</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProperties.map((property) => (
            <Link
              key={property.id}
              href={`/property/${property.id}`}
              className="card overflow-hidden group no-underline"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">{property.title}</h3>
                  <span className="text-blue-600 font-bold text-sm whitespace-nowrap">{property.price}</span>
                </div>

                <div className="flex items-center text-gray-500 text-xs mb-3 gap-1">
                  <MapPin className="w-3 h-3" />
                  {property.location}
                </div>

                <div className="pt-3 border-t border-gray-100">
                  {property.type !== 'Open Plot' ? (
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <Bed className="w-3 h-3" />
                        {property.beds} Beds
                      </div>
                      <div className="flex items-center gap-1">
                        <Bath className="w-3 h-3" />
                        {property.baths} Baths
                      </div>
                      <div className="flex items-center gap-1">
                        <Square className="w-3 h-3" />
                        {property.sqft} sqft
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Square className="w-3 h-3" />
                      Plot: {property.sqft} sqft
                    </div>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
