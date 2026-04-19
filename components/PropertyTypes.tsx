'use client';

import { Building2, Home, Castle, MapPin, TreePine, Warehouse } from 'lucide-react';
import Link from 'next/link';

const propertyTypes = [
  { icon: Home, title: 'Houses', count: '2,450+', slug: 'house' },
  { icon: Building2, title: 'Apartments', count: '1,850+', slug: 'apartment' },
  { icon: Castle, title: 'Villas', count: '680+', slug: 'villa' },
  { icon: MapPin, title: 'Gated Communities', count: '340+', slug: 'gated' },
  { icon: TreePine, title: 'Open Plots', count: '920+', slug: 'plot' },
  { icon: Warehouse, title: 'Commercial', count: '540+', slug: 'commercial' },
];

export default function PropertyTypes() {
  return (
    <section className="bg-gray-50">
      <div className="container py-16">
        <div className="section-header">
          <div className="section-eyebrow">Explore</div>
          <h2 className="section-title">Browse by Property Type</h2>
          <p className="section-subtitle">Find the perfect property for your needs</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {propertyTypes.map((type) => (
            <Link
              key={type.slug}
              href={`/buy?type=${type.slug}`}
              className="card p-4 text-center hover:border-blue-300 group no-underline"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-600 transition-colors">
                <type.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-sm text-gray-900 mb-1">{type.title}</h3>
              <p className="text-xs text-gray-500">{type.count} listings</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
