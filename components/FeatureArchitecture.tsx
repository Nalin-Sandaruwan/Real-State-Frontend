import { ArrowRight, CheckCircle2 } from "lucide-react";

export function FeatureArchitecture() {
  return (
    <section className="py-20 px-10 max-w-[1720px] mx-auto">
      <div className="flex justify-between items-start mb-20">
        <div className="w-1/4">
          <h3 className="text-2xl font-bold">Luxury Architecture</h3>
        </div>
        <div className="w-3/4">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-accent-blue" />
            <span className="font-semibold tracking-wider text-sm uppercase">Design Excellence</span>
          </div>
          <h2 className="text-[56px] font-bold leading-tight max-w-[800px]">
            Iconic Residences Crafted for Elevated Luxury Living
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="h-[600px] bg-gradient-to-b from-accent-blue/80 to-accent-blue rounded-[40px] p-8 flex flex-col justify-end relative overflow-hidden group">
          <div className="bg-white rounded-3xl p-8 transform transition-transform group-hover:-translate-y-2 duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent-green/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-accent-green" />
              </div>
              <span className="font-semibold uppercase tracking-wider text-sm">Modern Architecture</span>
            </div>
            <h4 className="text-2xl font-bold leading-snug">A Masterclass of Innovation in Innovating Design</h4>
          </div>
        </div>
        {/* Card 2 */}
        <div className="h-[600px] bg-gradient-to-b from-accent-blue/90 to-accent-blue rounded-[40px] p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="bg-white rounded-3xl p-8 transform transition-transform group-hover:-translate-y-2 duration-300 mt-auto mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent-green/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-accent-green" />
              </div>
              <span className="font-semibold uppercase tracking-wider text-sm">Elevated Lux Space</span>
            </div>
            <h4 className="text-2xl font-bold leading-snug">Where Form and Function Meet in Refined Harmony</h4>
            <p className="text-text-gray text-sm mt-4">Experience a lifestyle where comfort and sophistication exist in perfect harmony.</p>
          </div>
          <button className="w-full bg-main-dark text-white px-6 py-4 rounded-full flex items-center justify-between hover:bg-main-dark/90 transition-colors text-sm font-semibold">
            <span>Explore More</span> <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        {/* Card 3 */}
        <div className="h-[600px] bg-gradient-to-b from-accent-blue/70 to-accent-blue rounded-[40px] relative overflow-hidden">
          {/* Just a plain blue card as per design placeholder */}
        </div>
      </div>
    </section>
  );
}
