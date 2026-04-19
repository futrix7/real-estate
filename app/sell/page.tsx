'use client';

import { Home, DollarSign, TrendingUp, Users, Clock, CheckCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const steps = [
  {
    icon: Home,
    title: 'List Your Property',
    description: 'Add your property details, photos, and pricing information',
  },
  {
    icon: Users,
    title: 'Connect with Buyers',
    description: 'Our agents will showcase your property to qualified buyers',
  },
  {
    icon: TrendingUp,
    title: 'Negotiate Offers',
    description: 'Review and negotiate offers from interested buyers',
  },
  {
    icon: CheckCircle,
    title: 'Close the Deal',
    description: 'Complete the transaction with our expert guidance',
  },
];

const benefits = [
  'Expert market analysis and pricing strategy',
  'Professional photography and virtual tours',
  '24/7 property marketing across multiple platforms',
  'Dedicated agent support throughout the process',
  'Legal documentation and closing assistance',
  'Fast and secure transaction handling',
];

export default function SellPage() {
  const [formData, setFormData] = useState({
    propertyType: '',
    address: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you! We will contact you soon with a free property valuation.');
    setFormData({
      propertyType: '',
      address: '',
      bedrooms: '',
      bathrooms: '',
      sqft: '',
      name: '',
      email: '',
      phone: '',
    });
  };

  return (
    <main className="min-h-screen bg-white pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-16">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sell Your Property with Confidence
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Get a free valuation and connect with qualified buyers. Our expert agents will guide you through every step of the selling process.
            </p>
            <div className="flex gap-4">
              <button className="btn-primary">Get Free Valuation</button>
              <Link href="/buy" className="btn-secondary">Browse Properties</Link>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">How It Works</h2>
            <p className="text-gray-600">Simple steps to sell your property</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="card p-6 border-gray-200">
                <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-start gap-2 mb-3">
                  <span className="text-2xl font-bold text-blue-600">{index + 1}</span>
                  <h3 className="font-bold text-gray-900">{step.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Sell with LuxeHomes</h2>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white card p-8 border-gray-200">
              <img
                src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=600&auto=format&fit=crop"
                alt="Selling property"
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>Average selling time: 30 days</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span>Average price increase: 15%</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Qualified buyers: 500+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valuation form */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Get Your Free Valuation</h2>
            <p className="text-gray-600">Fill out the form below and our experts will provide a detailed property valuation</p>
          </div>

          <div className="card p-8 border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Property Type</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select property type</option>
                    <option value="house">House</option>
                    <option value="apartment">Apartment</option>
                    <option value="villa">Villa</option>
                    <option value="plot">Plot</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Property address"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Bedrooms</label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    placeholder="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Bathrooms</label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    placeholder="0"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">Square Feet</label>
                  <input
                    type="number"
                    name="sqft"
                    value={formData.sqft}
                    onChange={handleChange}
                    placeholder="0"
                    className="input-field"
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-900 mb-4">Your Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="input-field"
                      required
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-bold text-gray-900 mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full">
                <ArrowRight className="w-4 h-4" />
                Get Free Valuation
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
