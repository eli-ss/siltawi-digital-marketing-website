import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // Autoplay setup with cleanup
  useEffect(() => {
    if (!isHovered) {
      timerRef.current = setInterval(nextSlide, 5000);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isHovered]);

  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-brand-blue-800/20 relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            Client Success Stories
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            What Our Partners Say
          </h3>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Carousel Container */}
        <div className="relative bg-brand-blue-900/60 border border-brand-blue-800 rounded-3xl p-6 sm:p-12 shadow-2xl overflow-hidden min-h-[350px] sm:min-h-[300px] flex flex-col justify-between">
          
          {/* Large decorative quotation marks */}
          <div className="absolute top-6 left-6 text-brand-teal-500/10 pointer-events-none">
            <Quote className="w-20 h-20 transform -scale-x-100" />
          </div>

          {/* Testimonial Active Slide */}
          <div className="relative z-10 flex flex-col items-center justify-center space-y-6">
            
            {/* Rating Stars */}
            <div className="flex items-center space-x-1 justify-center">
              {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-brand-teal-400 text-brand-teal-400" />
              ))}
            </div>

            {/* Quote Text */}
            <p className="text-gray-200 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-2xl italic">
              "{TESTIMONIALS[activeIndex].quote}"
            </p>

            {/* Author details with small avatar */}
            <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-teal-500/40">
                <img
                  src={TESTIMONIALS[activeIndex].image}
                  alt={TESTIMONIALS[activeIndex].author}
                  className="object-cover w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="font-bold text-white text-base">
                  {TESTIMONIALS[activeIndex].author}
                </h4>
                <p className="text-xs text-brand-teal-400 uppercase tracking-wider font-semibold">
                  {TESTIMONIALS[activeIndex].position}, {TESTIMONIALS[activeIndex].company}
                </p>
              </div>
            </div>

          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-20">
            <button
              onClick={prevSlide}
              className="bg-brand-blue-800/80 hover:bg-brand-blue-800 text-gray-300 hover:text-white p-2.5 rounded-full border border-brand-blue-700/60 transition-all cursor-pointer shadow-lg hover:scale-105"
              aria-label="Previous client quote"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          
          <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-20">
            <button
              onClick={nextSlide}
              className="bg-brand-blue-800/80 hover:bg-brand-blue-800 text-gray-300 hover:text-white p-2.5 rounded-full border border-brand-blue-700/60 transition-all cursor-pointer shadow-lg hover:scale-105"
              aria-label="Next client quote"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Dots Indicators */}
        <div className="flex items-center justify-center space-x-2 mt-6">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeIndex === idx
                  ? "w-8 h-2 bg-brand-teal-400"
                  : "w-2.5 h-2.5 bg-brand-blue-750 hover:bg-brand-blue-700"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
