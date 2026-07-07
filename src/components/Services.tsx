import { useState } from "react";
import * as Icons from "lucide-react";
import { SERVICES } from "../data";

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.HelpCircle className={className} />;
  return <IconComponent className={className} />;
};

export default function Services() {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const handleSelectService = (name: string) => {
    // Fill in contact form with selected service or scroll to contact
    const contactForm = document.getElementById("contact");
    if (contactForm) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactForm.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Inject subject or service name into the form subject if it exists
      const subjectInput = document.getElementById("form-subject") as HTMLInputElement;
      if (subjectInput) {
        subjectInput.value = `Inquiry regarding ${name}`;
      }
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-brand-blue-900 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-brand-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-brand-blue-700/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            What We Do Best
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Main Service Pillars
          </h3>
          <p className="text-gray-400 mt-4 text-sm sm:text-base font-light">
            Empower your brand with data-driven methodologies, high-speed code, and stellar content that produces high-converting results.
          </p>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Services Grid (5 columns on large screen, or dynamic bento grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => {
            const isActive = activeCard === srv.id;

            return (
              <div
                key={srv.id}
                onMouseEnter={() => setActiveCard(srv.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`bg-brand-blue-800/40 border transition-all duration-300 rounded-3xl p-8 relative flex flex-col justify-between shadow-lg cursor-default h-full ${
                  isActive
                    ? "border-brand-teal-500/40 shadow-brand-teal-500/10 -translate-y-1 bg-brand-blue-850"
                    : "border-brand-blue-700/60"
                }`}
              >
                {/* Glow effect when active */}
                <div
                  className={`absolute -inset-px rounded-3xl bg-gradient-to-tr from-brand-teal-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 pointer-events-none ${
                    isActive ? "opacity-100" : ""
                  }`}
                />

                <div>
                  {/* Service Icon with animated ring */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl transition-all duration-300 ${
                      isActive ? "bg-brand-teal-500 text-brand-blue-900" : "bg-brand-teal-500/10 text-brand-teal-400"
                    }`}>
                      <DynamicIcon name={srv.iconName} className="w-7 h-7" />
                    </div>
                    <span className="text-xs text-brand-blue-700/80 font-bold font-mono">0{srv.id.replace("srv", "")}</span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-xl font-bold text-white mb-3 font-display">
                    {srv.name}
                  </h4>
                  <p className="text-gray-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {srv.description}
                  </p>

                  {/* Offerings list with custom indicators */}
                  <ul className="space-y-3 mb-8 text-left">
                    {srv.details.map((detail, index) => (
                      <li key={index} className="flex items-start space-x-2 text-xs sm:text-sm text-gray-300">
                        <Icons.Check className="w-4 h-4 text-brand-teal-400 shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick CTA Button */}
                <button
                  onClick={() => handleSelectService(srv.name)}
                  className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
                    isActive
                      ? "bg-brand-teal-500 text-brand-blue-900 hover:bg-brand-teal-400"
                      : "bg-brand-blue-900/40 text-brand-teal-400 hover:bg-brand-teal-500/10 border border-brand-teal-500/20"
                  }`}
                >
                  <span>Inquire Service</span>
                  <Icons.ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}

          {/* Consultation Promo Card (Fills the 6th slot on large screen bento grid) */}
          <div className="bg-gradient-to-br from-brand-blue-800 to-brand-teal-900/40 border border-brand-teal-500/30 rounded-3xl p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-teal-500/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />
            
            <div>
              <div className="p-3 bg-brand-teal-500/10 rounded-full text-brand-teal-400 w-fit mb-6">
                <Icons.HelpCircle className="w-6 h-6 animate-bounce" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Need a Custom Digital Blueprint?</h4>
              <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                Not sure which service pillar fits your current target? Let our specialists diagnose your current web performance, search rankings, and campaign metrics with a free, comprehensive marketing blueprint.
              </p>
            </div>

            <button
              onClick={() => handleSelectService("Custom Digital Blueprint")}
              className="mt-8 w-full bg-white text-brand-blue-900 hover:bg-gray-100 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-350 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Book Discovery Call</span>
              <Icons.Sparkles className="w-4 h-4 text-brand-teal-500" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
