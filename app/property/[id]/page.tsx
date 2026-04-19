'use client';

import { Bed, Bath, Square, MapPin, Phone, Mail, ArrowLeft, Home, Calendar, DollarSign, Zap, Trees, Lock } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { getPropertyById, formatPrice, Property } from '@/lib/api';
import BookingModal from '@/components/BookingModal';

export default function PropertyPage() {
  const params = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const loadProperty = async () => {
      if (params.id) {
        const data = await getPropertyById(parseInt(params.id as string));
        setProperty(data || null);
        setLoading(false);
      }
    };
    loadProperty();
  }, [params.id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-white pt-14">
        <div className="container py-10">
          <p className="text-gray-600">Loading property...</p>
        </div>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="min-h-screen bg-white pt-14">
        <div className="container py-10">
          <h1 className="text-xl font-bold text-gray-900">Property not found</h1>
          <Link href="/buy" className="text-blue-600 hover:text-blue-700 mt-3 inline-block text-sm">
            Back to Properties
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-14">
      <div className="container py-10">
        {/* Back button */}
        <Link href="/buy" className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 mb-4 no-underline text-sm">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Image */}
            <div className="mb-6">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-80 object-cover rounded-lg border border-gray-200"
              />
            </div>

            {/* Title and price */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">{property.title}</h1>
              <div className="flex items-center text-gray-600 gap-1 mb-2 text-sm">
                <MapPin className="w-3.5 h-3.5" />
                {property.location}
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-1">{formatPrice(property.price)}</div>
              <div className="text-gray-600 text-sm">${property.pricePerSqft}/sqft</div>
            </div>

            {/* Key specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {property.type !== 'plot' && (
                <>
                  <div className="card p-3 border-gray-200">
                    <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                      <Bed className="w-3.5 h-3.5" />
                      <span className="text-xs">Beds</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{property.beds}</div>
                  </div>
                  <div className="card p-3 border-gray-200">
                    <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                      <Bath className="w-3.5 h-3.5" />
                      <span className="text-xs">Baths</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">{property.baths}</div>
                  </div>
                </>
              )}
              <div className="card p-3 border-gray-200">
                <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                  <Square className="w-3.5 h-3.5" />
                  <span className="text-xs">Area</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{property.sqft.toLocaleString()}</div>
              </div>
              <div className="card p-3 border-gray-200">
                <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-xs">Year</span>
                </div>
                <div className="text-xl font-bold text-gray-900">{property.yearBuilt || 'N/A'}</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-2">About</h2>
              <p className="text-gray-700 text-sm leading-relaxed">{property.description}</p>
            </div>

            {/* Features */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Features</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-gray-700 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Property details */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <Home className="w-3.5 h-3.5" />
                    <span className="text-xs">Living Area</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{property.livingArea.toLocaleString()} sqft</div>
                </div>
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <Square className="w-3.5 h-3.5" />
                    <span className="text-xs">Lot Size</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{property.lotSize.toLocaleString()} sqft</div>
                </div>
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    <span className="text-xs">Parking</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{property.parking}</div>
                </div>
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span className="text-xs">Tax/yr</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{formatPrice(property.propertyTax)}</div>
                </div>
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span className="text-xs">HOA/mo</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{formatPrice(property.hoaFee)}</div>
                </div>
                <div className="card p-3 border-gray-200">
                  <div className="flex items-center gap-1.5 text-gray-600 mb-1">
                    <Trees className="w-3.5 h-3.5" />
                    <span className="text-xs">Rooms</span>
                  </div>
                  <div className="font-bold text-gray-900 text-sm">{property.rooms}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Agent card */}
            <div className="card p-4 border-gray-200 mb-4 sticky top-20">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Listing Agent</h3>

              <div className="mb-3">
                <h4 className="font-bold text-gray-900 text-sm">{property.agent.name}</h4>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <Phone className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600">Phone</p>
                    <p className="font-bold text-gray-900 text-xs">{property.agent.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <Mail className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600">Email</p>
                    <p className="font-bold text-gray-900 text-xs">{property.agent.email}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="btn-primary w-full mb-2 text-xs"
              >
                Schedule Tour
              </button>
              <button className="btn-secondary w-full text-xs">Make Inquiry</button>
            </div>

            {/* Quick info */}
            <div className="card p-4 border-gray-200">
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Quick Info</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="font-bold text-gray-900 capitalize">{property.status.replace('-', ' ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type</span>
                  <span className="font-bold text-gray-900 capitalize">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pool</span>
                  <span className="font-bold text-gray-900">{property.pool ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Gym</span>
                  <span className="font-bold text-gray-900">{property.gym ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Security</span>
                  <span className="font-bold text-gray-900">{property.security ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Garden</span>
                  <span className="font-bold text-gray-900">{property.garden ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        propertyTitle={property?.title}
      />
    </main>
  );
}
