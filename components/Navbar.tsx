'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Only show transparent navbar on the home page
  const isHome = pathname === '/';
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    // Set initial state
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset scroll state when route changes
  useEffect(() => {
    setScrolled(window.scrollY > 80);
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-white border-b border-gray-200'
      }`}
    >
      <div className="container">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 no-underline">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">LH</span>
            </div>
            <span className={`text-lg font-bold transition-colors duration-300 ${
              isTransparent ? 'text-white' : 'text-gray-900'
            }`}>
              Luxe<span className={isTransparent ? 'text-blue-300' : 'text-blue-600'}>Homes</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Buy', href: '/buy' },
              { label: 'Sell', href: '/sell' },
              { label: 'Properties', href: '/#properties' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className={`text-sm font-medium transition-colors duration-300 no-underline ${
                  isTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                {label}
              </Link>
            ))}

            <Link href="/book-appointment" className="btn-primary text-sm py-2.5 px-5 no-underline">
              <Phone className="w-4 h-4" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isTransparent ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            aria-label="Toggle menu"
          >
            {isOpen
              ? <X className={`w-5 h-5 ${isTransparent ? 'text-white' : 'text-gray-900'}`} />
              : <Menu className={`w-5 h-5 ${isTransparent ? 'text-white' : 'text-gray-900'}`} />
            }
          </button>
        </div>
      </div>

      {/* Mobile menu — always white */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="container py-4 space-y-1">
            {[
              { label: 'Buy', href: '/buy' },
              { label: 'Sell', href: '/sell' },
              { label: 'Properties', href: '/#properties' },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setIsOpen(false)}
                className="block py-2.5 px-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg text-sm font-medium transition-colors no-underline"
              >
                {label}
              </Link>
            ))}
            <div className="pt-2">
              <Link href="/book-appointment" onClick={() => setIsOpen(false)} className="btn-primary w-full no-underline">
                <Phone className="w-4 h-4" />
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
