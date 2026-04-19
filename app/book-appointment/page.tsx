'use client';

import {
  Phone, Mail, MapPin, Calendar, Clock, User,
  CheckCircle, Star, Shield, Headphones
} from 'lucide-react';
import { useState } from 'react';

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
];

const services = [
  { id: 'buy', label: 'Buy a Property' },
  { id: 'sell', label: 'Sell a Property' },
  { id: 'valuation', label: 'Property Valuation' },
  { id: 'tour', label: 'Schedule a Tour' },
  { id: 'consultation', label: 'Investment Consultation' },
  { id: 'other', label: 'Other' },
];

export default function BookAppointmentPage() {
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTime || !selectedService) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gray-50 pt-16">

      {/* Hero banner */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-500 py-14">
        <div className="container text-center">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-2">
            We're here for you
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Book an Appointment
          </h1>
          <p className="text-blue-100 text-lg max-w-xl mx-auto">
            Speak with one of our expert agents. We'll guide you through every step.
          </p>

          {/* Quick call CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-bold px-7 py-3 rounded-lg hover:bg-blue-50 transition-colors no-underline text-sm"
            >
              <Phone className="w-4 h-4" />
              Call Now: +1 (555) 123-4567
            </a>
            <a
              href="mailto:info@luxehomes.com"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/60 text-white font-semibold px-7 py-3 rounded-lg hover:bg-white/10 transition-colors no-underline text-sm"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </div>
        </div>
      </div>

      <div className="container py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Left: Form ── */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Appointment Booked!</h2>
                <p className="text-gray-600 mb-1">
                  Thank you, <span className="font-semibold text-gray-900">{form.name}</span>.
                </p>
                <p className="text-gray-600 mb-6">
                  We'll confirm your appointment via <span className="font-semibold">{form.email}</span> within 1 hour.
                </p>
                <div className="inline-flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-6 py-4 text-sm text-blue-800">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>{form.date} &nbsp;·&nbsp; {selectedTime}</span>
                </div>
                <div className="mt-6">
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', date: '', message: '' }); setSelectedTime(''); setSelectedService(''); }}
                    className="btn-secondary text-sm"
                  >
                    Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6">
                <h2 className="text-xl font-bold text-gray-900">Your Details</h2>

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input
                        type="text" name="name" value={form.name} onChange={handleChange}
                        placeholder="John Doe" className="input-field pl-10" required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Phone Number *</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      <input
                        type="tel" name="phone" value={form.phone} onChange={handleChange}
                        placeholder="+1 (555) 000-0000" className="input-field pl-10" required
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Email Address *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    <input
                      type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@example.com" className="input-field pl-10" required
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Service *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {services.map((s) => (
                      <button
                        key={s.id} type="button"
                        onClick={() => setSelectedService(s.id)}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all text-left ${
                          selectedService === s.id
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 text-gray-700 hover:border-blue-300'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Preferred Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    <input
                      type="date" name="date" value={form.date} onChange={handleChange}
                      className="input-field pl-10" required
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                </div>

                {/* Time slots */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">
                    Preferred Time *
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map((t) => (
                      <button
                        key={t} type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`py-2.5 rounded-lg border text-sm font-medium transition-all ${
                          selectedTime === t
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-gray-200 text-gray-700 hover:border-blue-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase tracking-wide mb-1.5">Additional Notes</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange}
                    placeholder="Tell us about your requirements..."
                    rows={3} className="input-field resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3 text-sm"
                  disabled={!selectedTime || !selectedService}
                  style={{ opacity: (!selectedTime || !selectedService) ? 0.6 : 1 }}
                >
                  <Calendar className="w-4 h-4" />
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>

          {/* ── Right: Info sidebar ── */}
          <div className="space-y-5">

            {/* Contact card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Contact Us Directly</h3>
              <div className="space-y-3">
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 border border-blue-100 hover:bg-blue-100 transition-colors no-underline group"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-blue-600 font-semibold">Call or WhatsApp</p>
                    <p className="text-sm font-bold text-gray-900">+1 (555) 123-4567</p>
                  </div>
                </a>
                <a
                  href="mailto:info@luxehomes.com"
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors no-underline"
                >
                  <div className="w-9 h-9 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">Email</p>
                    <p className="text-sm font-bold text-gray-900">info@luxehomes.com</p>
                  </div>
                </a>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200">
                  <div className="w-9 h-9 rounded-lg bg-gray-200 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-semibold">Office</p>
                    <p className="text-sm font-bold text-gray-900">123 Luxury Ave, Beverly Hills</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Office hours */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-blue-600" />
                <h3 className="font-bold text-gray-900">Office Hours</h3>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { day: 'Monday – Friday', hours: '9:00 AM – 6:00 PM' },
                  { day: 'Saturday', hours: '10:00 AM – 4:00 PM' },
                  { day: 'Sunday', hours: 'By Appointment' },
                ].map(({ day, hours }) => (
                  <div key={day} className="flex justify-between">
                    <span className="text-gray-600">{day}</span>
                    <span className="font-semibold text-gray-900">{hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Why us */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Why Book With Us</h3>
              <div className="space-y-3">
                {[
                  { icon: Star, text: 'Top-rated agents with 15+ years experience' },
                  { icon: Shield, text: 'Secure & confidential consultations' },
                  { icon: Headphones, text: '24/7 support after your appointment' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-700">{text}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
