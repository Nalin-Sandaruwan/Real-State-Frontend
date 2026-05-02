import { ArrowRight } from "lucide-react";

export function FeatureAccess() {
  return (
    <section className="py-32 px-10 max-w-[1720px] mx-auto">
      <div className="bg-white rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.05)] p-20 relative overflow-hidden">
        <div className="grid grid-cols-2 gap-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent-blue" />
              <span className="font-semibold tracking-wider text-sm uppercase">Luxury Standards</span>
            </div>
            <h2 className="text-[64px] font-bold leading-tight mb-20">Exclusive<br />Living Access</h2>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent-green/20 flex items-center justify-center shrink-0">
                <span className="text-xl font-bold text-accent-green">100%</span>
              </div>
              <span className="font-semibold uppercase tracking-wider text-sm">Luxury Standard</span>
            </div>
          </div>

          <div>
            <div className="border-b border-divider pb-12 mb-12">
              <span className="text-sm font-bold tracking-wider uppercase text-text-gray mb-4 block">Premium Collection</span>
              <p className="text-2xl font-medium leading-relaxed max-w-[500px]">Connecting you to elevated and exclusive luxury living with uncompromising quality.</p>
            </div>
            <div className="flex justify-between items-end">
              <h3 className="text-3xl font-bold max-w-[300px] leading-snug">Connecting You to Elevated and Exclusive Luxury Living</h3>
              <div className="w-16 h-16 rounded-full border border-divider flex items-center justify-center cursor-pointer hover:bg-input-bg transition-colors">
                <ArrowRight className="w-6 h-6 -rotate-45" />
              </div>
            </div>
            <button className="mt-12 bg-main-dark text-white px-8 py-4 rounded-full flex items-center gap-2 hover:bg-main-dark/90 transition-colors text-sm font-semibold">
              Explore More <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
