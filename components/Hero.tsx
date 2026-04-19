'use client';

import { Search, MapPin, Home, DollarSign, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [searchType, setSearchType] = useState('buy');

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury gated community"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay — dark at top for navbar, dark at bottom for content */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 w-full container py-24 pt-32">

        {/* Headline */}
        <div className="text-center mb-10">
          <p className="text-blue-300 text-sm font-semibold uppercase tracking-widest mb-3">
            Premium Real Estate
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 leading-tight">
            Find Your <span className="text-blue-400">Dream</span> Home
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Discover premium properties from our curated collection of luxury homes, villas, and gated communities.
          </p>
        </div>

        {/* Search card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 mb-10 max-w-4xl mx-auto border border-gray-100">

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
            {['buy', 'rent', 'sell'].map((type) => (
              <button
                key={type}
                onClick={() => setSearchType(type)}
                className={`py-2 px-6 rounded-md text-sm font-semibold capitalize transition-all ${
                  searchType === type
                    ? 'bg-white text-blue-600 border border-blue-200'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Row 1 — Location + Property Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="City, neighborhood, or address"
                  className="input-field pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Property Type</label>
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <select className="input-field pl-10 appearance-none cursor-pointer bg-white">
                  <option>All Types</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Plot</option>
                  <option>Commercial</option>
                </select>
              </div>
            </div>
          </div>

          {/* Row 2 — Price Range + Search */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Price Range</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <select className="input-field pl-10 appearance-none cursor-pointer bg-white">
                  <option>Any Price</option>
                  <option>Under $500k</option>
                  <option>$500k – $1M</option>
                  <option>$1M – $2M</option>
                  <option>$2M+</option>
                </select>
              </div>
            </div>
            <div className="md:col-span-2 flex items-end">
              <button className="btn-primary w-full h-[46px] text-sm">
                <Search className="w-4 h-4" />
                Search Properties
              </button>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
          <Link href="/buy" className="btn-primary px-8 py-3 text-sm">
            <ChevronRight className="w-4 h-4" />
            Browse Properties
          </Link>
          <Link
            href="/sell"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-semibold text-white border-2 border-white/60 rounded-lg hover:bg-white/10 transition-all no-underline"
          >
            Sell Your Property
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-3xl mx-auto">
          {[
            { label: 'Properties Listed', value: '5,000+' },
            { label: 'Happy Clients', value: '10,000+' },
            { label: 'Expert Agents', value: '200+' },
            { label: 'Years Experience', value: '15+' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
