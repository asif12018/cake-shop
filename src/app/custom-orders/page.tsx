import Navbar from '@/components/Navbar';
import Cart from '@/components/Cart';
import Image from 'next/image';

export default function CustomOrdersPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-amber-100 selection:text-amber-900 text-gray-900">
      <Navbar />
      <Cart />

      <main className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif mb-4">Bespoke Creations</h1>
          <p className="text-gray-500 font-light max-w-2xl mx-auto">
            From elegant wedding tiers to whimsical birthday designs, our master pastry chefs will bring your vision to life.
          </p>
        </div>

        {/* Process Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          <div className="text-center p-8 bg-white border border-gray-100 shadow-sm">
            <span className="text-4xl font-serif text-amber-200 block mb-4">01</span>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-3">Consultation</h3>
            <p className="text-gray-500 font-light text-sm">Fill out our inquiry form or meet with our chefs to discuss your theme, flavors, and design inspirations.</p>
          </div>
          <div className="text-center p-8 bg-white border border-gray-100 shadow-sm">
            <span className="text-4xl font-serif text-amber-200 block mb-4">02</span>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-3">Tasting & Design</h3>
            <p className="text-gray-500 font-light text-sm">Sample our signature sponges and buttercreams while we sketch a custom design tailored for your event.</p>
          </div>
          <div className="text-center p-8 bg-white border border-gray-100 shadow-sm">
            <span className="text-4xl font-serif text-amber-200 block mb-4">03</span>
            <h3 className="font-semibold uppercase tracking-wider text-sm mb-3">The Masterpiece</h3>
            <p className="text-gray-500 font-light text-sm">Our artisans carefully bake, assemble, and hand-decorate your cake, ready for delivery on your special day.</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Inspiration Image */}
          <div className="relative aspect-[4/5] w-full bg-gray-100 overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1557925923-33b251dc3296?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Custom wedding cake" 
              fill 
              className="object-cover"
            />
          </div>

          {/* Inquiry Form */}
          <div className="bg-white p-8 md:p-12 border border-gray-100 shadow-xl">
            <h2 className="text-2xl font-serif mb-2">Request a Custom Quote</h2>
            <p className="text-gray-500 font-light text-sm mb-8">Please provide at least 2 weeks notice for custom orders.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Name</label>
                  <input type="text" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Email</label>
                  <input type="email" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Event Date</label>
                  <input type="date" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent text-gray-600" />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Guest Count</label>
                  <input type="number" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Event Type</label>
                <select className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent text-gray-600">
                  <option>Wedding</option>
                  <option>Birthday</option>
                  <option>Corporate Event</option>
                  <option>Anniversary</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Design Ideas / Theme</label>
                <textarea rows={4} className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-amber-600 bg-transparent resize-none"></textarea>
              </div>

              <button type="button" className="w-full py-4 bg-gray-900 text-white text-sm font-semibold uppercase tracking-widest hover:bg-amber-700 transition-colors mt-4">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
