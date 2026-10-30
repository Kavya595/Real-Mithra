import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Calendar, 
  Building, 
  MessageSquare,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { companyInfo, projectsList } from '../data/projectsData';

export default function ContactSection({ selectedProject, hideHeader = false }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: selectedProject || 'Mithra Royal Palm County',
    budget: '₹ 25 Lakhs - ₹ 50 Lakhs',
    visitDate: '',
    pickupRequired: 'Yes, please provide free site pickup',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      phone: '',
      email: '',
      project: 'Mithra Royal Palm County',
      budget: '₹ 25 Lakhs - ₹ 50 Lakhs',
      visitDate: '',
      pickupRequired: 'Yes, please provide free site pickup',
      message: ''
    });
  };

  return (
    <section id="contact" className={`${hideHeader ? 'py-12 lg:py-16' : 'py-20 lg:py-28'} bg-brand-blue-50/70 relative`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
              <Mail className="w-3.5 h-3.5 text-brand-green-500" />
              Connect With Real Mithra
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Schedule a Site Visit & <span className="text-brand-green-500">Fill the Form</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Take the first step towards owning your high-value plot or luxury villa. Our property managers will guide you through transparent site inspections and legal documentation.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Cards & Office Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main Office Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-200/80 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-blue-100 flex items-center justify-center text-brand-blue-700">
                  <Building className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900">Corporate Headquarters</h3>
                  <p className="text-xs text-brand-green-600 font-bold">Real Mithra Townships Pvt. Ltd.</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold mb-0.5">Address:</strong>
                    <span>{companyInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold mb-0.5">Direct Enquiries:</strong>
                    <div className="space-y-0.5">
                      <a href={`tel:${companyInfo.phone}`} className="block hover:text-brand-blue-600 font-semibold">{companyInfo.phone}</a>
                      <a href={`tel:${companyInfo.altPhone}`} className="block hover:text-brand-blue-600 font-semibold">{companyInfo.altPhone}</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold mb-0.5">Email Support:</strong>
                    <a href={`mailto:${companyInfo.email}`} className="block hover:text-brand-blue-600">{companyInfo.email}</a>
                    <a href={`mailto:${companyInfo.salesEmail}`} className="block hover:text-brand-blue-600">{companyInfo.salesEmail}</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-bold mb-0.5">Office & Site Visiting Hours:</strong>
                    <span>Monday - Sunday: 9:00 AM - 7:30 PM (Free Site Pickups available on all days)</span>
                  </div>
                </div>
              </div>

              {/* RERA Badge Strip */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center gap-2.5 bg-brand-blue-50/80 p-3 rounded-xl border border-brand-blue-100">
                <ShieldCheck className="w-6 h-6 text-brand-green-600 flex-shrink-0" />
                <div className="text-xs text-slate-700">
                  <span className="font-extrabold text-brand-blue-900">Government Registered:</span> {companyInfo.reraReg}
                </div>
              </div>
            </div>

            {/* Quick Benefits Card */}
            <div className="bg-gradient-to-br from-brand-blue-700 to-brand-blue-900 text-white p-6 rounded-3xl shadow-lg">
              <h4 className="text-base font-extrabold mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-green-400" />
                Complimentary Site Visit Privileges
              </h4>
              <ul className="text-xs space-y-2 text-brand-blue-100">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                  <span>Free doorstep AC car pickup & drop for your entire family</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                  <span>Personal consultation with Senior Land Surveyor & Architect</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand-green-400 flex-shrink-0" />
                  <span>Original revenue records, link documents & legal scrutiny set inspection</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Right Column: The Lead Form ("Fill the Form") */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-brand-blue-200/90 shadow-xl relative">
              
              {isSubmitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-green-100 text-brand-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">Form Submitted Successfully!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-brand-blue-700">{formData.name}</strong>. Our Project Specialist for <strong className="text-brand-green-600">{formData.project}</strong> has received your inquiry and will call you on <strong className="text-slate-800">{formData.phone}</strong> shortly.
                  </p>
                  <div className="p-4 bg-brand-blue-50 rounded-2xl max-w-sm mx-auto border border-brand-blue-200 text-xs text-slate-700 text-left space-y-1">
                    <div><strong>Project:</strong> {formData.project}</div>
                    <div><strong>Budget:</strong> {formData.budget}</div>
                    {formData.visitDate && <div><strong>Preferred Visit:</strong> {formData.visitDate}</div>}
                    <div><strong>Site Pickup:</strong> {formData.pickupRequired}</div>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="bg-brand-blue-600 hover:bg-brand-blue-700 text-white px-6 py-2.5 rounded-xl font-bold text-xs"
                    >
                      Fill Another Form / Change Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-brand-blue-100 pb-3 mb-4">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                      Project Booking & Site Visit Form
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      Fill the form below to receive the complete price breakdown, master plan, and special launch offers.
                    </p>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Mobile Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Email & Interested Project */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="e.g. rajesh@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Interested Project *
                      </label>
                      <select
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50 font-medium text-slate-800"
                      >
                        {projectsList.map(p => (
                          <option key={p.id} value={p.title}>{p.title} ({p.category})</option>
                        ))}
                        <option value="Custom Plot / Bulk Land">Custom Plot / Bulk Land Investment</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget & Visit Date */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Target Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50 text-slate-800"
                      >
                        <option value="Under ₹ 25 Lakhs">Under ₹ 25 Lakhs</option>
                        <option value="₹ 25 Lakhs - ₹ 50 Lakhs">₹ 25 Lakhs - ₹ 50 Lakhs</option>
                        <option value="₹ 50 Lakhs - ₹ 1 Crore">₹ 50 Lakhs - ₹ 1 Crore</option>
                        <option value="Above ₹ 1 Crore">Above ₹ 1 Crore</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Preferred Site Visit Date
                      </label>
                      <input
                        type="date"
                        name="visitDate"
                        value={formData.visitDate}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50"
                      />
                    </div>
                  </div>

                  {/* Free Pickup Preference */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Complimentary Doorstep Pickup?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50/60 cursor-pointer hover:bg-brand-blue-50 text-xs font-medium">
                        <input
                          type="radio"
                          name="pickupRequired"
                          value="Yes, please provide free site pickup"
                          checked={formData.pickupRequired === 'Yes, please provide free site pickup'}
                          onChange={handleChange}
                          className="accent-brand-green-500"
                        />
                        <span>Yes, Free AC Pickup Needed</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-slate-50/60 cursor-pointer hover:bg-brand-blue-50 text-xs font-medium">
                        <input
                          type="radio"
                          name="pickupRequired"
                          value="No, I will drive directly to site"
                          checked={formData.pickupRequired === 'No, I will drive directly to site'}
                          onChange={handleChange}
                          className="accent-brand-green-500"
                        />
                        <span>No, I will drive directly</span>
                      </label>
                    </div>
                  </div>

                  {/* Message / Requirements */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Specific Requirements / Questions (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows="3"
                      placeholder="e.g. Looking for East facing 200 Sq. Yd plot near park..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 focus:border-brand-green-500 bg-slate-50/50"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold py-4 px-6 rounded-xl text-base shadow-lg shadow-brand-green-500/30 hover:shadow-xl hover:shadow-brand-green-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3"
                    >
                      {isSubmitting ? (
                        <span>Submitting Your Form...</span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Submit Form & Get Priority Site Visit</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-slate-500 mt-2">
                      🔒 Your details are 100% confidential. No spam guarantee.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
