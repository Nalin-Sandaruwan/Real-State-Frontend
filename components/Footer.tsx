import { ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20">
      {/* Top Links */}
      <div className="px-10 max-w-[1720px] mx-auto grid grid-cols-4 gap-10 py-20 bg-white">
        <div>
          <h4 className="font-bold text-lg mb-6">About Luxing</h4>
          <p className="text-text-gray font-medium leading-relaxed max-w-[300px]">
            Contact us for inquiries, partnerships, or to discover more about our exclusive properties.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Properties</h4>
          <ul className="space-y-4 text-text-gray font-medium">
            <li><a href="#" className="hover:text-main-dark transition-colors">Signature Residences</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Luxury Apartments</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Penthouse Suites</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Living Spaces</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-text-gray font-medium">
            <li><a href="#" className="hover:text-main-dark transition-colors">Why Luxing</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Luxury Access</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Client Reviews</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Our Ethos</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6">Support</h4>
          <ul className="space-y-4 text-text-gray font-medium">
            <li><a href="#" className="hover:text-main-dark transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-main-dark transition-colors">Contact Support</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Massive Blue Section */}
      <div className="relative w-full h-[600px] bg-accent-blue overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-white/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="w-[90%] max-w-[1720px] bg-white rounded-[40px] p-16 flex items-center justify-between shadow-2xl">
            <h2 className="text-[180px] font-bold tracking-tighter leading-none text-main-dark">Luxing</h2>

            <div className="w-full max-w-[400px]">
              <span className="text-sm font-bold uppercase tracking-wider mb-4 block">Our Newsletter</span>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full bg-input-bg border border-divider rounded-full px-8 py-5 text-lg outline-none focus:border-accent-blue transition-colors"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-main-dark text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-main-dark/90 transition-colors text-sm font-semibold">
                  Subscribe <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
