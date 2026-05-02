import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Intro } from "../components/Intro";
import { FeatureDesign } from "../components/FeatureDesign";
import { FeatureAccess } from "../components/FeatureAccess";
import { FeatureArchitecture } from "../components/FeatureArchitecture";
import { Testimonials } from "../components/Testimonials";
import { Footer } from "../components/Footer";

export default function LuxingLandingPage() {
  return (
    <div className="relative w-full max-w-[1920px] mx-auto bg-white min-h-screen font-sans text-main-dark overflow-x-hidden">
      {/* Background Gradients */}
      {/* Background 01 */}
      <div className="absolute top-[168px] left-0 w-full h-[1844px] bg-gradient-luxing -z-10" />
      {/* Background 02 */}
      <div className="absolute top-[2012px] left-0 w-full h-[1920px] bg-gradient-luxing -z-10" />
      {/* Background 03 */}
      <div className="absolute top-[4731px] left-0 w-full h-[1572px] bg-gradient-luxing -z-10" />

      <Navbar />
      <Hero />
      <Intro />
      <FeatureDesign />
      <FeatureAccess />
      <FeatureArchitecture />
      <Testimonials />
      <Footer />
    </div>
  );
}
