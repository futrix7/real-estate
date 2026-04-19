'use client';

import { Bed, Bath, Square, MapPin, Filter } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getPropertiesByStatus, formatPrice } from '@/lib/api';
import type { Property } from '@/lib/api';

export default function BuyPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [sortBy, setSortBy] = useState('newest');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProperties = async () => {
      const data = await getPropertiesByStatus('for-sale');
      setProperties(data);
      setLoading(false);
    };
    loadProperties();
  }, []);

  const sorted = [...properties].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return b.id - a.id;
  });

  return (
    <main className="min-h-screen bg-gray-50 pt-14">
      <div className="container py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Properties for Sale</h1>
          <p className="text-sm text-gray-600">Browse our collection of premium properties</p>
        </div>

        {/* Filters */}
        <div className="card p-4 mb-6 border-gray-200">
          <div className="flex flex-col md:flex-row gap-3 items-end">
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-900 mb-1">Search Location</label>
              <input
                type="text"
                placeholder="City or address"
                className="input-field"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-900 mb-1">Property Type</label>
              <select className="input-field text-xs">
                <option>All Types</option>
                <option>House</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Plot</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-900 mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field text-xs"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
            <button className="btn-primary">
              <Filter className="w-3.5 h-3.5" />
              Filter
            </button>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-4">
          <p className="text-xs text-gray-600">Showing {sorted.length} properties</p>
        </div>

        {/* Properties grid */}
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading properties...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((property) => (
              <Link
                key={property.id}
                href={`/property/${property.id}`}
                className="card overflow-hidden group border-gray-200 hover:border-blue-300 no-underline"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-40">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2">
                    <span className="badge badge-primary text-xs">{property.type}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1">{property.title}</h3>

                  <div className="flex items-center text-gray-500 text-xs mb-2 gap-1">
                    <MapPin className="w-3 h-3" />
                    <span className="line-clamp-1">{property.location}</span>
                  </div>

                  <div className="mb-2 pb-2 border-t border-gray-200">
                    <div className="text-blue-600 font-bold text-sm">{formatPrice(property.price)}</div>
                    <div className="text-gray-500 text-xs">${property.pricePerSqft}/sqft</div>
                  </div>

                  {/* Specs */}
                  {property.type !== 'plot' ? (
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <div className="flex items-center gap-0.5">
                        <Bed className="w-3 h-3" />
                        {property.beds}
                      </div>
                      <div className="flex items-center gap-0.5">
                        <Bath className="w-3 h-3" />
                        {property.baths}
                      </div>
                      <div className="flex items-center gap-0.5">
                        <Square className="w-3 h-3" />
                        {property.sqft}
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-0.5 text-xs text-gray-600">
                      <Square className="w-3 h-3" />
                      {property.sqft} sqft
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
