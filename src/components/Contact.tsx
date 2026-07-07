import { useState, FormEvent, ChangeEvent } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle, Clock, Map, Navigation, ArrowRight } from "lucide-react";
import { COMPANY_NAME, COMPANY_LOCATION, COMPANY_PHONE, COMPANY_EMAIL } from "../data";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Digital Marketing",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please provide a valid email.";
    }
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty.";
    return newErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Digital Marketing",
        subject: "",
        message: ""
      });
      // Clear success alert after 6 seconds
      setTimeout(() => setIsSuccess(false), 6000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-brand-blue-900 relative overflow-hidden">
      {/* Visual background element */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Start Your Digital Journey
          </h3>
          <p className="text-gray-400 mt-4 text-sm sm:text-base font-light">
            Ready to scale your organic presence or launch high-converting paid funnels? Fill out the brief form below, and our architects will reach back in 24 hours.
          </p>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-brand-blue-800/40 border border-brand-blue-700/60 p-6 sm:p-10 rounded-3xl backdrop-blur-md shadow-2xl relative">
            
            {isSuccess && (
              <div className="mb-6 p-4 bg-brand-teal-500/10 border border-brand-teal-500/30 rounded-2xl flex items-start space-x-3 text-brand-teal-400 animate-pulse">
                <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-left text-xs sm:text-sm">
                  <p className="font-bold">Thank You for Connecting!</p>
                  <p className="font-light text-gray-300">Your consultation blueprint has been logged. Our strategist will review it and coordinate a calendar invitation shortly.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="text-left space-y-1.5">
                  <label htmlFor="form-name" className="text-xs font-semibold text-gray-300">Full Name *</label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-brand-blue-900 border ${
                      errors.name ? "border-red-500" : "border-brand-blue-700/80 focus:border-brand-teal-500/50"
                    } text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-colors duration-200`}
                    placeholder="E.g. Abebe Balcha"
                  />
                  {errors.name && <p className="text-[11px] text-red-500">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="text-left space-y-1.5">
                  <label htmlFor="form-email" className="text-xs font-semibold text-gray-300">Email Address *</label>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-brand-blue-900 border ${
                      errors.email ? "border-red-500" : "border-brand-blue-700/80 focus:border-brand-teal-500/50"
                    } text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-colors duration-200`}
                    placeholder="E.g. abebe@gmail.com"
                  />
                  {errors.email && <p className="text-[11px] text-red-500">{errors.email}</p>}
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Phone */}
                <div className="text-left space-y-1.5">
                  <label htmlFor="form-phone" className="text-xs font-semibold text-gray-300">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    id="form-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full bg-brand-blue-900 border border-brand-blue-700/80 focus:border-brand-teal-500/50 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-colors"
                    placeholder="E.g. +251 900 000 000"
                  />
                </div>

                {/* Service */}
                <div className="text-left space-y-1.5">
                  <label htmlFor="form-service" className="text-xs font-semibold text-gray-300">Service Required</label>
                  <select
                    id="form-service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full bg-brand-blue-900 border border-brand-blue-700/80 focus:border-brand-teal-500/50 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-colors"
                  >
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Website Development">Website Development</option>
                    <option value="Branding & Design">Branding & Design</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="SEO Services">SEO Services</option>
                  </select>
                </div>

              </div>

              {/* Subject */}
              <div className="text-left space-y-1.5">
                <label htmlFor="form-subject" className="text-xs font-semibold text-gray-300">Subject</label>
                <input
                  type="text"
                  id="form-subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-brand-blue-900 border border-brand-blue-700/80 focus:border-brand-teal-500/50 text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-colors"
                  placeholder="Inquiry or Project Brief"
                />
              </div>

              {/* Message */}
              <div className="text-left space-y-1.5">
                <label htmlFor="form-message" className="text-xs font-semibold text-gray-300">Your Message *</label>
                <textarea
                  id="form-message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full bg-brand-blue-900 border ${
                    errors.message ? "border-red-500" : "border-brand-blue-700/80 focus:border-brand-teal-500/50"
                  } text-white rounded-xl p-4 text-sm focus:outline-none transition-colors duration-200`}
                  placeholder="Tell us about your brand challenges and growth benchmarks..."
                />
                {errors.message && <p className="text-[11px] text-red-500">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-brand-teal-500 to-brand-teal-400 hover:from-brand-teal-400 hover:to-brand-teal-300 text-brand-blue-900 font-extrabold py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-55 cursor-pointer"
              >
                <span>{isSubmitting ? "Sending Blueprint..." : "Submit Consultation Request"}</span>
                {!isSubmitting && <Send className="w-5 h-5 shrink-0" />}
              </button>

            </form>
          </div>

          {/* Right Column: Details & Interactive Map Mockup */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full text-left">
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white font-display">Contact Details</h4>
              <p className="text-gray-400 text-xs sm:text-sm font-light">
                Feel free to visit our corporate office or schedule a video call. Our team is available from Monday to Friday, 9:00 AM to 6:00 PM.
              </p>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-teal-500/10 text-brand-teal-400 rounded-xl border border-brand-teal-500/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Headquarters</h5>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                    {COMPANY_LOCATION}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-teal-500/10 text-brand-teal-400 rounded-xl border border-brand-teal-500/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Call Direct</h5>
                  <p className="text-gray-300 text-xs sm:text-sm font-light">
                    {COMPANY_PHONE}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-teal-500/10 text-brand-teal-400 rounded-xl border border-brand-teal-500/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Support Inbox</h5>
                  <p className="text-gray-300 text-xs sm:text-sm font-light">
                    {COMPANY_EMAIL}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-teal-500/10 text-brand-teal-400 rounded-xl border border-brand-teal-500/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Operational Hours</h5>
                  <p className="text-gray-300 text-xs sm:text-sm font-light">
                    Mon - Fri: 9:00 AM - 6:00 PM (EAT)
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Vector Map Placeholder */}
            <div className="bg-brand-blue-800/40 border border-brand-blue-700/60 rounded-3xl p-6 relative overflow-hidden shadow-xl group">
              <div className="absolute inset-0 bg-brand-blue-900/40 opacity-30 pointer-events-none" />
              
              {/* Map Layout Mockup */}
              <div className="relative aspect-video w-full rounded-2xl border border-brand-blue-700/50 bg-brand-blue-950 flex flex-col items-center justify-center p-4 overflow-hidden">
                
                {/* Simulated Grid streets */}
                <div className="absolute inset-0 opacity-15 pointer-events-none" 
                  style={{
                    backgroundImage: `linear-gradient(#14B8A6 1px, transparent 1px), linear-gradient(90deg, #14B8A6 1px, transparent 1px)`,
                    backgroundSize: '36px 36px'
                  }}
                />

                {/* Diagonal abstract roads */}
                <div className="absolute top-0 left-0 w-full h-[3px] bg-brand-teal-500/25 rotate-12 origin-top-left" />
                <div className="absolute bottom-0 right-0 w-full h-[3px] bg-brand-blue-700/35 -rotate-12 origin-bottom-right" />
                <div className="absolute top-1/2 left-0 w-full h-[5px] bg-brand-teal-500/10" />

                {/* Locator Pin glow */}
                <div className="relative flex flex-col items-center space-y-1 z-10 animate-float">
                  <div className="w-6 h-6 rounded-full bg-brand-teal-400 flex items-center justify-center shadow-lg shadow-brand-teal-400/40 relative">
                    <div className="absolute inset-0 bg-brand-teal-400/50 rounded-full animate-ping" />
                    <MapPin className="w-4.5 h-4.5 text-brand-blue-900" />
                  </div>
                  <span className="bg-brand-blue-900 text-white font-semibold text-[10px] px-2 py-0.5 rounded-md border border-brand-teal-500/30 whitespace-nowrap">
                    Kazanchis, Addis Ababa
                  </span>
                </div>

                {/* Coordinates Indicator */}
                <div className="absolute bottom-2 left-2 flex items-center space-x-1 bg-brand-blue-900/80 backdrop-blur-sm p-1.5 rounded-md border border-brand-blue-800 text-[9px] font-mono text-gray-400">
                  <Navigation className="w-3 h-3 text-brand-teal-400" />
                  <span>9.0300° N, 38.7400° E</span>
                </div>
              </div>

              {/* Info & External Link */}
              <div className="pt-4 flex items-center justify-between relative z-10">
                <div className="flex items-center space-x-2">
                  <Map className="w-4.5 h-4.5 text-brand-teal-400" />
                  <span className="text-xs font-semibold text-white">Find Us On Google Maps</span>
                </div>
                
                <a
                  href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-blue-900 hover:bg-brand-blue-800 text-brand-teal-400 hover:text-white px-4 py-2 rounded-xl text-xs font-bold border border-brand-teal-500/20 flex items-center space-x-1.5 transition-colors cursor-pointer"
                >
                  <span>Directions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
