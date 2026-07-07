import { ArrowRight, Sparkles, TrendingUp, Users, Award } from "lucide-react";

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-32 bg-brand-blue-900 overflow-hidden flex items-center"
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-brand-teal-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-brand-blue-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/5 right-1/10 w-96 h-96 bg-brand-teal-500/15 rounded-full blur-3xl pointer-events-none animate-pulse duration-5000" />
      
      {/* Abstract background grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(#14B8A6 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Value Prop */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-brand-blue-800/60 border border-brand-teal-500/30 text-brand-teal-400 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-teal-400 animate-pulse" />
              <span>Leading Digital Agency in Addis Ababa</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
              We Elevate Your Brand to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal-400 to-brand-teal-500">
                New Digital Heights
              </span>
            </h1>

            <p className="text-gray-300 text-lg sm:text-xl max-w-xl font-light leading-relaxed">
              Siltawi Digital Marketing crafts high-impact marketing campaigns, responsive custom web designs, and powerful SEO models to scale your enterprise.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto pt-4">
              <button
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-brand-blue-900 font-bold bg-gradient-to-r from-brand-teal-400 to-brand-teal-500 hover:from-brand-teal-400 hover:to-brand-teal-300 hover:shadow-lg hover:shadow-brand-teal-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-white font-semibold bg-brand-blue-800/80 hover:bg-brand-blue-800 border border-brand-blue-700 hover:border-brand-teal-500/50 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Request Pricing</span>
              </button>
            </div>

            {/* Quick Benefits row */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-brand-blue-800/60 w-full max-w-lg">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">100%</span>
                <span className="text-xs text-gray-400">Custom Designs</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">Data</span>
                <span className="text-xs text-gray-400">Driven Growth</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">ROI</span>
                <span className="text-xs text-gray-400">Focused Solutions</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md bg-brand-blue-800/40 border border-brand-blue-700/60 rounded-3xl p-6 sm:p-8 backdrop-blur-md shadow-2xl animate-float">
              
              {/* Card Header decoration */}
              <div className="flex items-center justify-between pb-6 border-b border-brand-blue-700/60">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs text-gray-400 font-mono tracking-wider">SILTAWI_LIVE_INSIGHTS</span>
              </div>

              {/* Card Content Mockup */}
              <div className="space-y-6 pt-6">
                {/* Metric Box */}
                <div className="bg-brand-blue-900/60 p-4 rounded-2xl border border-brand-blue-800 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-brand-teal-500/10 rounded-xl text-brand-teal-400">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Average Campaign ROI</p>
                      <h3 className="text-lg font-bold text-white">+342% Organic Growth</h3>
                    </div>
                  </div>
                </div>

                {/* Stat Grid Mock */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-brand-blue-900/60 p-4 rounded-2xl border border-brand-blue-800">
                    <p className="text-xs text-gray-400">Active Retainers</p>
                    <p className="text-2xl font-extrabold text-brand-teal-400">50+</p>
                  </div>
                  <div className="bg-brand-blue-900/60 p-4 rounded-2xl border border-brand-blue-800">
                    <p className="text-xs text-gray-400">Lead Conversion</p>
                    <p className="text-2xl font-extrabold text-brand-orange-500">24.8%</p>
                  </div>
                </div>

                {/* Team member avatars display */}
                <div className="flex items-center justify-between bg-brand-blue-900/40 p-3 rounded-xl border border-brand-blue-800/40">
                  <div className="flex -space-x-2 overflow-hidden">
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue-800"
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100"
                      alt="Team Avatar"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue-800"
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100"
                      alt="Team Avatar"
                      referrerPolicy="no-referrer"
                    />
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-brand-blue-800"
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100"
                      alt="Team Avatar"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-xs text-gray-300 font-medium">15+ Digital Specialists On Call</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
