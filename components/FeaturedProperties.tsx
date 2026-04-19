'use client';

import { Bed, Bath, Square, MapPin, Heart, Share2, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getPropertiesByStatus, formatPrice, Property } from '@/lib/api';

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProperties = async () => {
      const data = await getPropertiesByStatus('for-sale');
      setProperties(data.slice(0, 6));
      setLoading(false);
    };
    loadProperties();
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <section id="properties" className="bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <div className="section-eyebrow">Handpicked for You</div>
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-subtitle mt-2">Explore our curated selection of premium properties</p>
          </div>
          <Link href="/buy" className="btn-primary whitespace-nowrap">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading properties...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property) => (
              <Link
                key={property.id}
                href={`/property/${property.id}`}
                className="card overflow-hidden group border-gray-200 hover:border-blue-300 no-underline"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="badge badge-primary">{property.type}</span>
                  </div>
                  {/* Actions */}
                  <div className="absolute top-3 right-3 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(property.id);
                      }}
                      className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          favorites.includes(property.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                    <button
                      onClick={(e) => e.preventDefault()}
                      className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors"
                    >
                      <Share2 className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 text-sm line-clamp-2 mb-1">{property.title}</h3>

                  <div className="flex items-center text-gray-500 text-xs mb-3 gap-1">
                    <MapPin className="w-3 h-3" />
                    <span className="line-clamp-1">{property.location}</span>
                  </div>

                  <div className="mb-3 pb-3 border-t border-gray-200">
                    <div className="text-blue-600 font-bold text-base">{formatPrice(property.price)}</div>
                    <div className="text-gray-500 text-xs">${property.pricePerSqft}/sqft</div>
                  </div>

                  {/* Specs */}
                  {property.type !== 'plot' ? (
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
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
