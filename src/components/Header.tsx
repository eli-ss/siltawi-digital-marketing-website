import { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { COMPANY_LOGO_URL, COMPANY_NAME } from "../data";

interface HeaderProps {
  onOpenConsultation: () => void;
}

export default function Header({ onOpenConsultation }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "team", label: "Team" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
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
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-blue-900/95 backdrop-blur-md shadow-lg border-b border-brand-blue-800/50 py-3"
          : "bg-transparent py-5"
      }`}
      id="site-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-brand-teal-400 rounded-lg p-1"
            aria-label="Siltawi Digital Marketing - Go to home"
          >
            <img
              src={COMPANY_LOGO_URL}
              alt={COMPANY_NAME}
              className="h-10 sm:h-12 w-auto object-contain bg-white/5 p-1 rounded-md"
              referrerPolicy="no-referrer"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" aria-label="Desktop Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-teal-400 ${
                  activeSection === item.id
                    ? "text-brand-teal-400 bg-brand-blue-800/40"
                    : "text-gray-300 hover:text-white hover:bg-brand-blue-800/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={onOpenConsultation}
              className="flex items-center space-x-2 bg-gradient-to-r from-brand-teal-500 to-brand-blue-700 hover:from-brand-teal-400 hover:to-brand-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg hover:shadow-brand-teal-500/20 transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-brand-teal-400 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Free Consultation</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-teal-400 p-2 rounded-lg"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      <div
        className={`fixed inset-0 top-[64px] sm:top-[72px] bg-brand-blue-900/98 backdrop-blur-lg z-40 transform transition-transform duration-300 ease-in-out lg:hidden border-t border-brand-blue-800 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-6 space-y-6 overflow-y-auto">
          <nav className="flex flex-col space-y-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  activeSection === item.id
                    ? "text-brand-teal-400 bg-brand-blue-800/60"
                    : "text-gray-300 hover:text-white hover:bg-brand-blue-800/30"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-brand-blue-800">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-brand-teal-500 to-brand-teal-400 text-brand-blue-900 font-bold py-3 px-6 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-brand-teal-400 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Get Free Consultation</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
