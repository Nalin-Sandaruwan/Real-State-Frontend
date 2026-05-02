import { ArrowRight, Star } from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-32 px-10 max-w-[1720px] mx-auto text-center relative">
      <div className="flex items-center justify-center gap-2 mb-8">
        <div className="w-2 h-2 rounded-full bg-accent-blue" />
        <span className="font-semibold tracking-wider text-sm uppercase">Client Reviews</span>
      </div>

      <h2 className="text-[56px] font-bold leading-tight mb-24 max-w-[800px] mx-auto">
        Insights from Our Luxury Living Community
      </h2>

      <div className="relative max-w-[1000px] mx-auto">
        {/* Floating Avatars (Represented by Blue circles) */}
        <div className="absolute -left-20 top-0 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-accent-blue" />
          <span className="font-bold text-sm">John Smith, CEO</span>
        </div>
        <div className="absolute left-[30%] -bottom-16 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-accent-blue" />
          <span className="font-bold text-sm">Eleanor V., Artisan</span>
        </div>
        <div className="absolute -right-10 top-10 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-accent-blue" />
          <span className="font-bold text-sm">M. R., Real Estate</span>
        </div>

        <p className="text-4xl md:text-[40px] font-medium leading-snug mb-16 px-12">
          "Luxing truly delivers a refined living experience. Every detail feels thoughtfully designed and exceptionally comfortable for modern lifestyles."
        </p>

        <div className="flex items-center justify-center gap-4">
          <button className="w-12 h-12 rounded-full bg-main-dark text-white flex items-center justify-center hover:bg-main-dark/90 transition-colors">
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
          <button className="w-12 h-12 rounded-full bg-main-dark text-white flex items-center justify-center hover:bg-main-dark/90 transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Brands */}
      <div className="mt-32 flex items-center justify-center gap-8">
        <div className="bg-white border border-divider shadow-sm px-10 py-4 rounded-full flex items-center gap-3">
          <Star className="w-5 h-5" /> <span className="text-xl font-bold">LuxeIn</span>
        </div>
        <div className="bg-white border border-divider shadow-sm px-10 py-4 rounded-full flex items-center gap-3">
          <Star className="w-5 h-5" /> <span className="text-xl font-bold">Excelsior</span>
        </div>
        <div className="bg-white border border-divider shadow-sm px-10 py-4 rounded-full flex items-center gap-3">
          <Star className="w-5 h-5" /> <span className="text-xl font-bold">PremioLa</span>
        </div>
        <div className="bg-white border border-divider shadow-sm px-10 py-4 rounded-full flex items-center gap-3">
          <Star className="w-5 h-5" /> <span className="text-xl font-bold">MagnaVista</span>
        </div>
      </div>
    </section>
  );
}
