'use client';

import { Shield, TrendingUp, Users, Award, Clock, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Secure Transactions',
    description: 'Bank-level security for all your property deals',
  },
  {
    icon: TrendingUp,
    title: 'Market Insights',
    description: 'Real-time market data and price trends',
  },
  {
    icon: Users,
    title: 'Expert Agents',
    description: 'Work with certified professionals',
  },
  {
    icon: Award,
    title: 'Premium Listings',
    description: 'Access exclusive properties',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock assistance',
  },
  {
    icon: Headphones,
    title: 'Virtual Tours',
    description: 'Experience properties remotely',
  },
];

export default function Features() {
  return (
    <section className="bg-white">
      <div className="container py-16">
        <div className="section-header">
          <div className="section-eyebrow">Our Advantage</div>
          <h2 className="section-title">Why Choose LuxeHomes</h2>
          <p className="section-subtitle">Experience premium real estate services</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="card p-6 text-center border-gray-200">
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
