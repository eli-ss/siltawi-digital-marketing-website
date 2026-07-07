import { useState, FormEvent, ChangeEvent } from "react";
import { X, CheckCircle, Calendar, Phone, Sparkles } from "lucide-react";
import { COMPANY_NAME } from "../data";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Digital Marketing",
    preferredDate: "",
    preferredTime: "morning"
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
    if (!formData.preferredDate) newErrors.preferredDate = "Please choose a preferred date.";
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
      // Automatically close modal after success view
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 5000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue-900/90 backdrop-blur-md">
      
      {/* Background close overlay */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="bg-brand-blue-800 border border-brand-blue-700 max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl relative z-10 p-6 sm:p-8">
        
        {/* Close trigger */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-brand-blue-900/80 hover:bg-brand-blue-900 text-gray-400 hover:text-white p-2 rounded-full border border-brand-blue-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 bg-brand-teal-500/10 rounded-full flex items-center justify-center text-brand-teal-400 mx-auto border border-brand-teal-500/30">
              <CheckCircle className="w-10 h-10 animate-bounce" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-2xl font-display font-extrabold text-white">
                Consultation Secured!
              </h3>
              <p className="text-sm text-gray-300 font-light max-w-xs mx-auto leading-relaxed">
                Thank you for scheduling a strategy blueprint. We have registered your request for <span className="font-semibold text-brand-teal-400">{formData.preferredDate}</span> ({formData.preferredTime}). Our lead strategist will email you a calendar invitation.
              </p>
            </div>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="bg-brand-teal-500 hover:bg-brand-teal-400 text-brand-blue-900 font-extrabold py-3 px-8 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Header */}
            <div className="text-left space-y-2 pr-8">
              <div className="inline-flex items-center space-x-1 bg-brand-teal-500/10 text-brand-teal-400 px-3 py-1 rounded-full text-[10px] font-mono border border-brand-teal-500/20">
                <Sparkles className="w-3 h-3" />
                <span>Zero-Risk Growth Assessment</span>
              </div>
              <h3 className="text-2xl font-display font-extrabold text-white">
                Book Free Consultation
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-light">
                Secure a 30-minute strategy call with our digital directors to diagnose your web speed, organic SEO positioning, and paid funnel viability.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              
              {/* Name */}
              <div className="space-y-1.5">
                <label htmlFor="modal-name" className="text-xs font-semibold text-gray-300">Full Name *</label>
                <input
                  type="text"
                  id="modal-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full bg-brand-blue-900 border ${
                    errors.name ? "border-red-500" : "border-brand-blue-700/85 focus:border-brand-teal-500/50"
                  } text-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors`}
                  placeholder="E.g. Selamawit Tadesse"
                />
                {errors.name && <p className="text-[10px] text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label htmlFor="modal-email" className="text-xs font-semibold text-gray-300">Email Address *</label>
                <input
                  type="email"
                  id="modal-email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full bg-brand-blue-900 border ${
                    errors.email ? "border-red-500" : "border-brand-blue-700/85 focus:border-brand-teal-500/50"
                  } text-white rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors`}
                  placeholder="E.g. selamawit@gmail.com"
                />
                {errors.email && <p className="text-[10px] text-red-500">{errors.email}</p>}
              </div>

              {/* Service Pillar Selection */}
              <div className="space-y-1.5">
                <label htmlFor="modal-service" className="text-xs font-semibold text-gray-300">Pillar of Interest</label>
                <select
                  id="modal-service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full bg-brand-blue-900 border border-brand-blue-700/85 focus:border-brand-teal-500/50 text-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                >
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Website Development">Website Development</option>
                  <option value="Branding & Design">Branding & Design</option>
                  <option value="Content Creation">Content Creation</option>
                  <option value="SEO Services">SEO Services</option>
                </select>
              </div>

              {/* Date & Time Preferences */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Date */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-date" className="text-xs font-semibold text-gray-300">Preferred Date *</label>
                  <input
                    type="date"
                    id="modal-date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className={`w-full bg-brand-blue-900 border ${
                      errors.preferredDate ? "border-red-500" : "border-brand-blue-700/85 focus:border-brand-teal-500/50"
                    } text-white rounded-xl px-4 py-3 text-sm focus:outline-none`}
                  />
                  {errors.preferredDate && <p className="text-[10px] text-red-500">{errors.preferredDate}</p>}
                </div>

                {/* Time slot */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-time" className="text-xs font-semibold text-gray-300">Time Slot</label>
                  <select
                    id="modal-time"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full bg-brand-blue-900 border border-brand-blue-700/85 focus:border-brand-teal-500/50 text-white rounded-xl px-4 py-3 text-sm focus:outline-none"
                  >
                    <option value="morning">Morning (9:00 AM - 12:00 PM)</option>
                    <option value="afternoon">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="evening">Late Afternoon (5:00 PM - 6:00 PM)</option>
                  </select>
                </div>

              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-gradient-to-r from-brand-teal-500 to-brand-teal-400 hover:from-brand-teal-400 hover:to-brand-teal-300 text-brand-blue-900 font-extrabold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 disabled:opacity-55 cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>{isSubmitting ? "Locking in slot..." : "Confirm Booking Date"}</span>
              </button>

            </form>
          </div>
        )}

      </div>

    </div>
  );
}
