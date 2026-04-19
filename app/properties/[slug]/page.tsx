import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const propertyTypeData: Record<string, any> = {
  'houses': {
    title: 'Houses',
    description: 'Browse our collection of beautiful houses',
    count: '2,450+',
  },
  'apartments': {
    title: 'Apartments',
    description: 'Modern apartments in prime locations',
    count: '1,850+',
  },
  'villas': {
    title: 'Villas',
    description: 'Luxury villas with premium amenities',
    count: '680+',
  },
  'gated-communities': {
    title: 'Gated Communities',
    description: 'Secure gated communities with exclusive amenities',
    count: '340+',
  },
  'open-plots': {
    title: 'Open Plots',
    description: 'Prime land plots for development',
    count: '920+',
  },
  'commercial': {
    title: 'Commercial',
    description: 'Commercial properties and spaces',
    count: '540+',
  },
};

export default function PropertyTypePage({ params }: { params: { slug: string } }) {
  const data = propertyTypeData[params.slug];

  if (!data) {
    return (
      <main className="min-h-screen bg-white pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-2xl font-bold text-gray-900">Property type not found</h1>
          <Link href="/properties" className="text-blue-600 hover:text-blue-700 mt-4 inline-block">
            Back to Properties
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 no-underline">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{data.title}</h1>
          <p className="text-gray-600 mb-2">{data.description}</p>
          <p className="text-blue-600 font-bold">{data.count} listings available</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <p className="text-gray-600 mb-4">Properties in this category are coming soon.</p>
          <Link href="/properties" className="text-blue-600 hover:text-blue-700 font-bold">
            View all properties →
          </Link>
        </div>
      </div>
    </main>
  );
}
