import Link from "next/link";
import Hero from "@/components/ui/animated-shader-hero";
import { BackgroundShader } from "@/components/ui/background-shader";
import { Sparkles, Zap, ShieldCheck, Star, CircleArrowRight } from "lucide-react";
import { CardStack, CardStackItem } from "@/components/ui/card-stack";
import TestimonialCards, { TestimonialData } from "@/components/ui/expand-cards";

const featureItems: CardStackItem[] = [
  {
    id: 1,
    title: "Premium Quality",
    description: "Sourced from top-tier manufacturers with rigorous quality certifications and testing.",
    imageSrc: "/features/feature-1.png",
  },
  {
    id: 2,
    title: "Free Shipping",
    description: "Enjoy free shipping on every order. We deliver nationwide with careful handling.",
    imageSrc: "/features/feature-2.png",
  },
  {
    id: 3,
    title: "10-Year Warranty",
    description: "Every product comes backed by an industry-leading 10-year warranty for total peace of mind.",
    imageSrc: "/features/feature-3.png",
  },
  {
    id: 4,
    title: "Eco Impact",
    description: "Join a community dedicated to reducing carbon footprint through sustainable innovation.",
    imageSrc: "/features/feature-4.png",
  }
];

const testimonialsData: TestimonialData[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Sustainable Architect",
    company: "EcoBuild",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
    testimonial: "The performance of the 400W solar panels exceeded my expectations. They look stunning on the roof and the energy yield is consistent even on cloudy days."
  },
  {
    id: 2,
    name: "Marcus Thorne",
    role: "Off-Grid Specialist",
    company: "WildTech",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&auto=format&fit=crop&q=80",
    testimonial: "The hybrid inverter is a game changer. The switching speed is so fast that my work computers don't even flicker during power outages. Pure quality."
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    role: "Environmental Consultant",
    company: "GreenVision",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80",
    testimonial: "Customer service at Greenergy is exceptional. They helped me design my entire residential setup from scratch and the carbon savings are incredible."
  },
  {
    id: 4,
    name: "David Chen",
    role: "Solar Installer",
    company: "SunLogic",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
    testimonial: "I've installed hundreds of batteries, but the Greenergy PowerWall is by far the easiest to configure. The app integration is flawless."
  },
  {
    id: 5,
    name: "Sophia Martinez",
    role: "Homeowner",
    company: "Residential",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80",
    testimonial: "Switching to solar was the best decision for our family. Our energy bills dropped by 80%, and we feel good about our contribution to the planet."
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Tech Lead",
    company: "FutureGrid",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80",
    testimonial: "The build quality of their turbines is remarkable. Low noise, high output, and the maintenance intervals are much longer than competitors."
  },
  {
    id: 7,
    name: "Dr. Linda Gray",
    role: "Sustainability Director",
    company: "GreenCity",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80",
    testimonial: "We've implemented Greenergy solutions across our entire campus. The carbon reduction is quantifiable and the financial ROI was reached in record time."
  }
];

export const metadata = {
  title: "Greenergy — Premium Green Energy Products",
  description:
    "Shop solar panels, inverters, batteries, wind turbines and more. Build a sustainable future with Greenergy",
};

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <BackgroundShader />
      <Hero
        trustBadge={{
          text: "Trusted by 50,000+ eco-conscious enthusiasts",
          icons: [<Sparkles key="1" size={16} />, <Zap key="2" size={16} />, <ShieldCheck key="3" size={16} />]
        }}
        headline={{
          line1: "Clean Energy,",
          line2: "Brighter Future"
        }}
        subtitle="Discover premium solar panels, inverters, batteries, and more — everything you need to power your home and business sustainably."
        className="-mt-16"
      />

      {/* Features Section */}
      <section className="relative h-screen overflow-hidden bg-[#272727]">
        {/* Looping Background Asset */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-40"
          >
            <source
              src="/features/bg-features.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#50D890]/30 to-transparent z-20" />

        <div className="relative z-20 h-full flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="text-left shrink-0 max-w-xl">
                <span className="text-[#50D890] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">
                  Why Greenergy?
                </span>
                <h2 className="text-5xl md:text-6xl font-black text-[#EFFFFB] tracking-tighter mb-6 leading-[0.9]">
                  The Future of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#50D890] to-[#4F98CA]">Sustainable</span> <br />
                  Power
                </h2>
                <p className="text-[#EFFFFB]/60 text-lg leading-relaxed">
                  We bridge the gap between innovation and accessibility, providing world-class energy solutions that don't compromise on style or efficiency.
                </p>
              </div>

              <div className="flex justify-center lg:justify-end overflow-visible">
                <CardStack
                  items={featureItems}
                  cardWidth={480}
                  cardHeight={320}
                  overlap={0.75}
                  autoAdvance
                  intervalMs={3000}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative h-screen overflow-hidden bg-[#272727]/30 backdrop-blur-md">
        <div className="relative z-20 h-full flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center mb-8">
              <span className="text-[#4F98CA] font-bold uppercase tracking-[0.2em] text-[10px] mb-2 block">
                Social Proof
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-[#EFFFFB] tracking-tighter mb-4 leading-tight">
                What Our <span className="text-[#50D890]">Community</span> Says
              </h2>
              <div className="flex items-center justify-center gap-2 text-[#EFFFFB]/40 bg-[#EFFFFB]/5 px-4 py-1.5 rounded-full border border-[#EFFFFB]/10 w-fit mx-auto">
                <Star className="fill-[#50D890] text-[#50D890] size-3" />
                <span className="text-xs font-bold uppercase tracking-wider">4.9/5 Average Rating</span>
              </div>
            </div>

            <TestimonialCards testimonials={testimonialsData} />
          </div>
        </div>
      </section>
      {/* Stats & CTA Combined Section - High Tech Dashboard Redesign */}
      <section className="relative h-screen overflow-hidden">
        {/* Refined contrast overlay */}
        <div className="absolute inset-0 z-0 bg-[#272727]/30 backdrop-blur-[2px] pointer-events-none" />
        
        <div className="relative z-20 h-full flex items-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Side: Call to Action */}
              <div className="lg:col-span-7 text-left space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#50D890]/10 border border-[#50D890]/20 text-[#50D890] font-bold text-[10px] uppercase tracking-[0.2em] mb-4">
                  <Zap size={14} className="fill-[#50D890]" />
                  Join the Mission
                </div>
                
                <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#EFFFFB] tracking-tighter leading-[0.85] uppercase">
                  Powering <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#50D890] via-[#EFFFFB] to-[#4F98CA]">Tomorrow</span>
                </h2>
                
                <p className="text-[#EFFFFB]/50 max-w-xl text-lg md:text-xl font-medium leading-relaxed italic border-l-4 border-[#50D890] pl-6 py-2">
                  "The most effective way to predict the future is to build it. Step into a world where energy is clean, consistent, and owned by you."
                </p>

                <div className="relative group w-fit">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#50D890] to-[#4F98CA] rounded-full blur opacity-20 group-hover:opacity-60 transition duration-500"></div>
                  <Link
                    href="/products"
                    className="relative inline-flex items-center gap-4 bg-[#EFFFFB] px-10 py-5 rounded-full text-lg font-black text-[#272727] transition-all duration-300 hover:bg-[#50D890] active:scale-95 uppercase tracking-tighter"
                  >
                    Get Started Now
                    <CircleArrowRight className="size-6 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Right Side: High-Tech Metrics Dashboard */}
              <div className="lg:col-span-5 grid grid-cols-1 gap-6 relative">
                 {/* Visual HUD Decoration */}
                 <div className="absolute -inset-8 bg-[#50D890]/5 blur-[80px] rounded-full z-0 pointer-events-none" />
                 
                 {[
                   { value: "50K+", label: "Trusted Partners", desc: "Energy Independence achieved", icon: <Sparkles className="text-[#50D890]" size={20} /> },
                   { value: "120K", label: "Active Panels", desc: "Net-zero energy produced", icon: <Zap className="text-[#4F98CA]" size={20} /> },
                   { value: "98%", label: "Satisfaction", desc: "Premium support rating", icon: <ShieldCheck className="text-[#EFFFFB]" size={20} /> },
                 ].map((stat, i) => (
                   <div key={i} className="relative z-10 p-6 rounded-3xl border border-[#EFFFFB]/5 bg-[#272727]/40 backdrop-blur-xl group hover:border-[#50D890]/20 transition-all duration-500 overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent -mr-16 -mt-16 rounded-full group-hover:scale-150 transition-transform duration-1000" />
                      
                      <div className="flex items-start gap-5">
                         <div className="p-3 rounded-2xl bg-[#EFFFFB]/5 border border-[#EFFFFB]/10">
                            {stat.icon}
                         </div>
                         <div>
                            <div className="text-4xl font-black text-[#EFFFFB] tracking-tighter mb-1">
                               {stat.value}
                            </div>
                            <div className="text-sm font-bold text-[#50D890] uppercase tracking-widest mb-1.5">
                               {stat.label}
                            </div>
                            <div className="text-[11px] font-medium text-[#EFFFFB]/30 uppercase tracking-tight italic">
                               {stat.desc}
                            </div>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
