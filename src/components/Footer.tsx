import { ArrowUp, Facebook, Linkedin, Twitter, Send, Globe, Heart } from "lucide-react";
import { COMPANY_NAME, COMPANY_LOGO_URL } from "../data";

export default function Footer() {
  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "team", label: "Team" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleNavClick = (id: string) => {
    const element = document.getElementById(id);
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
    <footer className="bg-brand-blue-900 border-t border-brand-blue-800/80 text-gray-400 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-brand-blue-800/60 items-start text-left">
          
          {/* Logo & Branding */}
          <div className="md:col-span-5 space-y-6">
            <button
              onClick={handleScrollToTop}
              className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-brand-teal-400 rounded-lg p-1"
              aria-label="Siltawi Digital Marketing - Back to top"
            >
              <img
                src={COMPANY_LOGO_URL}
                alt={COMPANY_NAME}
                className="h-10 sm:h-12 w-auto object-contain bg-white/5 p-1 rounded-md"
                referrerPolicy="no-referrer"
              />
            </button>
            <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              We empower businesses with innovative, data-driven, and results-oriented digital solutions that drive growth, enhance brand visibility, and create meaningful customer connections.
            </p>
            
            {/* Socials Row */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-blue-800 hover:bg-brand-teal-500 hover:text-brand-blue-900 text-gray-300 p-2.5 rounded-full transition-all border border-brand-blue-700/60 cursor-pointer"
                aria-label="Siltawi on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-blue-800 hover:bg-brand-teal-500 hover:text-brand-blue-900 text-gray-300 p-2.5 rounded-full transition-all border border-brand-blue-700/60 cursor-pointer"
                aria-label="Siltawi on Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-blue-800 hover:bg-brand-teal-500 hover:text-brand-blue-900 text-gray-300 p-2.5 rounded-full transition-all border border-brand-blue-700/60 cursor-pointer"
                aria-label="Siltawi on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                className="bg-brand-blue-800 hover:bg-brand-teal-500 hover:text-brand-blue-900 text-gray-300 p-2.5 rounded-full transition-all border border-brand-blue-700/60 cursor-pointer"
                aria-label="Siltawi on Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-mono">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-brand-teal-400 transition-colors font-light focus:outline-none cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Areas */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white tracking-wider uppercase font-mono">
              Key Pillars
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400 font-light">
              <li className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-brand-teal-400 shrink-0" />
                <span>Modern Digital Strategy</span>
              </li>
              <li className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-brand-teal-400 shrink-0" />
                <span>High-Speed Responsive Platforms</span>
              </li>
              <li className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-brand-teal-400 shrink-0" />
                <span>Localized SMM & Influencer Growth</span>
              </li>
              <li className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-brand-teal-400 shrink-0" />
                <span>First-Page SEO Model Development</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.</span>
            <span className="hidden sm:inline text-brand-blue-800">|</span>
            <span className="flex items-center justify-center space-x-1">
              <span>Crafted for premium African brands with</span>
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
            </span>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={handleScrollToTop}
            className="bg-brand-blue-800 hover:bg-brand-teal-500 hover:text-brand-blue-900 text-gray-300 p-3 rounded-full border border-brand-blue-700/60 transition-all cursor-pointer group shadow-lg"
            aria-label="Scroll back to top of page"
          >
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

      </div>
    </footer>
  );
}
