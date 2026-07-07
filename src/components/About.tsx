import { useState, useEffect } from "react";
import * as Icons from "lucide-react";
import { MISSION, VISION, CORE_VALUES, STATS } from "../data";

// Helper to render Lucide icon dynamically
const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

export default function About() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0, 0]);

  // Simulate counter animation when section is in viewport
  useEffect(() => {
    const targets = [100, 50, 15, 3, 95];
    const duration = 2000; // ms
    const steps = 50;
    const stepTime = duration / steps;
    
    let currentStep = 0;
    
    const timer = setInterval(() => {
      currentStep++;
      setCounts(
        targets.map((target) => {
          const val = Math.floor((target * currentStep) / steps);
          return val > target ? target : val;
        })
      );
      
      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-20 md:py-28 bg-brand-blue-800/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue-900 via-brand-teal-500 to-brand-blue-900 opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            Discover Our Story
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            About Siltawi Digital Marketing
          </h3>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Mission & Vision Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          {/* Mission Card */}
          <div className="bg-brand-blue-800/40 border border-brand-blue-700/60 p-8 rounded-3xl relative group hover:border-brand-teal-500/30 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-brand-teal-500/10 rounded-2xl flex items-center justify-center text-brand-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icons.Target className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Our Mission</h4>
              <p className="text-gray-300 font-light leading-relaxed">
                {MISSION}
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-teal-500/5 rounded-tl-full pointer-events-none" />
          </div>

          {/* Vision Card */}
          <div className="bg-brand-blue-800/40 border border-brand-blue-700/60 p-8 rounded-3xl relative group hover:border-brand-teal-500/30 transition-all duration-300 shadow-xl flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-brand-teal-500/10 rounded-2xl flex items-center justify-center text-brand-teal-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Icons.Compass className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-4">Our Vision</h4>
              <p className="text-gray-300 font-light leading-relaxed">
                {VISION}
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-brand-teal-500/5 rounded-tl-full pointer-events-none" />
          </div>

        </div>

        {/* Counter Statistics Grid */}
        <div className="bg-brand-blue-900/60 border border-brand-blue-800 p-8 sm:p-12 rounded-3xl mb-20 shadow-2xl relative">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-teal-500/5 to-transparent rounded-3xl pointer-events-none" />
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 relative z-10 text-center">
            {STATS.map((stat, idx) => {
              // Extract numerical prefix or suffix to append to animated value
              const hasPlus = stat.value.includes("+");
              const hasPercent = stat.value.includes("%");
              const displayVal = counts[idx];

              return (
                <div key={stat.id} className="flex flex-col items-center justify-center space-y-2 p-2">
                  <div className="p-3 bg-brand-blue-800/60 rounded-full text-brand-teal-400 mb-2 border border-brand-blue-700/40">
                    <DynamicIcon name={stat.iconName} className="w-6 h-6" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white">
                    {displayVal}
                    {hasPlus && "+"}
                    {hasPercent && "%"}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 font-medium">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Core Values Section */}
        <div className="text-center mb-12">
          <h4 className="text-xl font-bold text-white mb-2">Our Core Values</h4>
          <p className="text-gray-400 max-w-xl mx-auto text-sm">
            The fundamental principles guiding our work, relationships, and strategic directions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_VALUES.map((val) => (
            <div
              key={val.id}
              className="bg-brand-blue-900/40 border border-brand-blue-800 hover:border-brand-teal-500/20 p-6 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-md flex items-start space-x-4"
            >
              <div className="p-3 bg-brand-teal-500/10 rounded-xl text-brand-teal-400 shrink-0">
                <DynamicIcon name={val.iconName} className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h5 className="font-semibold text-white mb-1.5">{val.title}</h5>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{val.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
