import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-amber-100 selection:text-amber-900 text-gray-900">
      <Navbar />
      <Cart />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Get in Touch</h1>
          <p className="text-gray-500 font-light max-w-2xl mx-auto">
            Whether you have a question about our menu, need help with an order, or just want to say hello, we'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-serif mb-6">Visit Our Patisserie</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 uppercase tracking-wider text-sm">Location</h3>
                    <p className="text-gray-600 font-light">123 Artisan Avenue<br/>Culinary District, Dhaka 1200</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 uppercase tracking-wider text-sm">Phone</h3>
                    <p className="text-gray-600 font-light">+880 1XXX XXXXXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-amber-600 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1 uppercase tracking-wider text-sm">Email</h3>
                    <p className="text-gray-600 font-light">hello@lartisan.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-sm">
              <h3 className="font-serif text-xl mb-4">Opening Hours</h3>
              <ul className="space-y-3 text-gray-600 font-light">
                <li className="flex justify-between border-b border-gray-50 pb-2">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-gray-50 pb-2">
                  <span>Saturday</span>
                  <span>9:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between text-amber-700">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 border border-gray-100 shadow-xl">
            <h2 className="text-2xl font-serif mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 transition-colors bg-transparent" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 transition-colors bg-transparent" />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 transition-colors bg-transparent" />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Your Message</label>
                <textarea id="message" rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 transition-colors bg-transparent resize-none"></textarea>
              </div>
              <button type="button" className="w-full py-4 bg-gray-900 text-white text-sm font-semibold uppercase tracking-widest hover:bg-amber-700 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
