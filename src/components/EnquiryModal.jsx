import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle, FileText, Phone, Sparkles } from 'lucide-react';
import { projectsList } from '../data/projectsData';

export default function EnquiryModal({ isOpen, onClose, defaultProject }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    project: defaultProject || 'Dream City',
    requirements: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const validProjects = projectsList.map(p => p.title);
    if (defaultProject && validProjects.includes(defaultProject)) {
      setFormData(prev => ({ ...prev, project: defaultProject }));
    } else {
      setFormData(prev => ({ ...prev, project: projectsList[0]?.title || 'Dream City' }));
    }
  }, [defaultProject]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const subject = encodeURIComponent(`Enquiry - ${formData.project || 'Real Mithra Townships'} (${formData.name})`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || 'Not provided'}\nProject: ${formData.project}\nMessage: ${formData.message || 'N/A'}`
      );
      window.location.href = `mailto:realmithratownships@gmail.com?subject=${subject}&body=${body}`;
      setLoading(false);
      setSubmitted(true);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Enquiry - ${formData.project || 'Real Mithra Townships'} (${formData.name})`,
          from_name: 'Real Mithra Townships Website',
          name: formData.name,
          phone: formData.phone,
          email: formData.email || 'Not provided',
          project: formData.project,
          message: formData.message || 'N/A'
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setTimeout(() => {
          setFormData(prev => ({ ...prev, name: '', phone: '', email: '', message: '' }));
          handleClose();
        }, 2500);
      } else {
        alert(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-brand-blue-100 overflow-hidden transform transition-all scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-brand-blue-700 to-brand-blue-800 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-brand-green-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold leading-tight">Fill Real Mithra Form</h3>
              <p className="text-xs text-brand-blue-200">Get Instant Callback, Brochure & Rates</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-brand-green-100 text-brand-green-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-extrabold text-slate-900">Thank You, {formData.name}!</h4>
              <p className="text-sm text-slate-600">
                Our dedicated township relationship manager will contact you on <strong className="text-slate-900">{formData.phone}</strong> in a few minutes.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 bg-brand-green-500 hover:bg-brand-green-600 text-white px-6 py-2.5 rounded-xl font-bold text-xs"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Mobile Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Select Project
                </label>
                <select
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50 font-medium text-slate-800"
                >
                  {projectsList.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Plot Size or Specific Requirement
                </label>
                <textarea
                  rows="2"
                  placeholder="e.g. 165 / 200 / 300 Sq Yd East or North facing villa plot..."
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold py-3.5 px-4 rounded-xl text-sm shadow-lg shadow-brand-green-500/25 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Submitting Form...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Form & Get Instant Callback</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
