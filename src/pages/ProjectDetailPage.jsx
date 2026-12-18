import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, 
  Check, 
  ArrowLeft, 
  ArrowRight, 
  ShieldCheck, 
  Calendar, 
  Compass, 
  Download, 
  Sparkles,
  Send,
  Building2,
  FileCheck,
  ChevronRight,
  Share2
} from 'lucide-react';
import { projectsList, companyInfo } from '../data/projectsData';

export default function ProjectDetailPage({ onOpenFormModal }) {
  const { id } = useParams();
  const project = projectsList.find((p) => p.id === Number(id)) || projectsList[0];

  const [activeImage, setActiveImage] = useState(project.image);

  useEffect(() => {
    setActiveImage(project.image);
  }, [project.id, project.image]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'e1afb9b6-b682-48a8-af35-cdbfb5b78321';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Site Visit / Enquiry - ${project.title} (${formData.name})`,
          from_name: 'Real Mithra Townships Website',
          project: project.title,
          name: formData.name,
          phone: formData.phone,
          email: formData.email || 'Not provided',
          preferredDate: formData.preferredDate || 'Not specified',
          message: formData.message || 'N/A'
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: '',
            phone: '',
            email: '',
            preferredDate: '',
            message: ''
          });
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

  const handleDownloadBrochure = () => {
    alert(`Downloading ${project.title} Master Layout Blueprint & E-Brochure (PDF)...`);
  };

  const otherProjects = projectsList.filter(p => p.id !== project.id);

  return (
    <div className="pt-24 sm:pt-28 pb-16 bg-brand-blue-50/40">
      
      {/* 1. Breadcrumbs & Top Navigation */}
      <div className="bg-white border-b border-brand-blue-100 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-brand-blue-600">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link to="/projects" className="hover:text-brand-blue-600">Projects</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-none">{project.title}</span>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 font-bold text-brand-blue-700 hover:text-brand-green-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      {/* 2. Project Header Banner */}
      <section className="bg-white py-8 sm:py-10 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-brand-green-500 text-white text-xs font-bold rounded-lg shadow-sm">
                  {project.badge}
                </span>
                <span className="px-3 py-1 bg-brand-blue-50 text-brand-blue-800 text-xs font-bold rounded-lg border border-brand-blue-200">
                  {project.approval}
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg">
                  {project.status}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
                {project.title}{project.id === 1 ? ' (Highway Facing Venture)' : ''}
              </h1>

              <p className="mt-2 text-sm sm:text-base text-slate-500 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                <span>{project.location}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenFormModal(`Price Request: ${project.title}`)}
                className="bg-brand-green-500 hover:bg-brand-green-600 text-white px-6 py-3.5 rounded-xl font-extrabold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Site Visit / Enquire</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadBrochure}
                className="bg-brand-blue-50 hover:bg-brand-blue-100 text-brand-blue-700 border border-brand-blue-200 px-5 py-3.5 rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure (PDF)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Project Detail Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual Gallery & Detailed Information */}
          <div className="lg:col-span-8 space-y-10">
            
            {/* Image Gallery Showcase */}
            <div className="bg-white rounded-3xl p-4 sm:p-6 border border-brand-blue-100 shadow-md">
              <div className="relative h-80 sm:h-[480px] rounded-2xl overflow-hidden bg-slate-950 mb-4 flex items-center justify-center">
                {activeImage?.endsWith('.mp4') ? (
                  <video
                    src={activeImage}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <img
                    src={activeImage}
                    alt={project.title}
                    className="w-full h-full object-contain transition-all duration-300"
                  />
                )}
                <div className="absolute top-4 left-4 bg-slate-950/70 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 pointer-events-none">
                  <Sparkles className="w-3.5 h-3.5 text-brand-green-400" />
                  <span>{activeImage?.endsWith('.mp4') ? 'Township Video Tour' : 'Verified Township Photo'}</span>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                {project.gallery.map((thumb, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(thumb)}
                    className={`relative h-20 sm:h-24 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === thumb 
                        ? 'border-brand-green-500 scale-95 shadow-md' 
                        : 'border-slate-200 hover:border-brand-blue-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    {thumb.endsWith('.mp4') ? (
                      <>
                        <video src={thumb} muted className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                          <span className="w-7 h-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center text-xs font-bold pl-0.5">▶</span>
                        </div>
                      </>
                    ) : (
                      <img src={thumb} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Key Specifications Grid */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-100 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-brand-green-500" />
                Masterplan Specifications
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Total Township Size</span>
                  <div className="text-base font-extrabold text-brand-blue-800 mt-0.5">{project.specs.totalArea}</div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Sanctioned Plots</span>
                  <div className="text-base font-extrabold text-brand-blue-800 mt-0.5">{project.specs.totalUnits}</div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Available Sizes</span>
                  <div className="text-base font-extrabold text-brand-green-600 mt-0.5">{project.plotSizes}</div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Road Infrastructure</span>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">{project.specs.roadWidths}</div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Plot Orientations</span>
                  <div className="text-xs font-bold text-slate-800 mt-0.5">{project.specs.facingOptions}</div>
                </div>

                <div className="p-4 rounded-2xl bg-brand-blue-50/70 border border-brand-blue-100">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Legal Approvals</span>
                  <div className="text-xs font-bold text-brand-blue-700 mt-0.5">{project.approval}</div>
                </div>
              </div>
            </div>

            {/* In-Depth Description */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-100 shadow-sm space-y-4">
              <h3 className="text-xl font-extrabold text-slate-900">
                Project Overview & Vision
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.description}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Designed with extreme focus on community well-being, the township features grand entrance gateways with dedicated security sentry posts, street lights, wide concrete pedestrian walkways, and expansive parks.
              </p>
            </div>

            {/* Township Amenities Checklist */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-100 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-green-500" />
                Township Infrastructure & Amenities
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-brand-blue-50/40 border border-brand-blue-100/80 text-xs sm:text-sm text-slate-800 font-medium">
                    <span className="w-5 h-5 rounded-full bg-brand-green-100 text-brand-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Connectivity & Location Advantages */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-100 shadow-sm">
              <h3 className="text-xl font-extrabold text-slate-900 mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-green-500" />
                Strategic Location & Connectivity
              </h3>

              <div className="space-y-3">
                {project.connectivity.map((conn, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-brand-green-500"></span>
                    <span>{conn}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Location Map */}
            {project.mapEmbedUrl && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-blue-100 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                  <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-brand-green-500" />
                    Project Location Map
                  </h3>
                  {project.mapCoords && (
                    <span className="text-xs font-bold text-brand-blue-700 bg-brand-blue-50 px-3 py-1 rounded-full border border-brand-blue-100">
                      {project.mapCoords}
                    </span>
                  )}
                </div>

                <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-brand-blue-100">
                  <iframe
                    src={project.mapEmbedUrl}
                    title={`${project.title} Google Map Location`}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Lead Form & Advisor Card */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            
            {/* The Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-brand-blue-200 shadow-xl">
              <div className="border-b border-brand-blue-100 pb-3 mb-5">
                <span className="text-[11px] font-bold text-brand-green-600 uppercase tracking-widest block">
                  Direct Project Inquiry
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                  Enquire & Request Price Sheet
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Receive verified layout blueprint, plot availability chart & price breakdown.
                </p>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-14 h-14 bg-brand-green-100 text-brand-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-extrabold text-slate-900">Inquiry Received!</h4>
                  <p className="text-xs text-slate-600">
                    Thank you, <strong>{formData.name}</strong>. Our Project Specialist for <strong>{project.title}</strong> will call you on <strong>{formData.phone}</strong> with the full details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-brand-blue-600 hover:underline pt-2 block mx-auto"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="Enter your 10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. ramesh@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Site Visit Date</label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Specific Requirements</label>
                    <textarea
                      rows="2"
                      placeholder="e.g. Looking for 250 Sq Yd East facing plot..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-green-500 bg-slate-50/50"
                    ></textarea>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold py-3.5 px-4 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <span>Submitting Request...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit & Get Price Sheet</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>

        </div>

        {/* 4. Other Landmark Projects */}
        <div className="mt-20 pt-10 border-t border-brand-blue-200">
          <h3 className="text-2xl font-extrabold text-slate-900 mb-8">
            Explore Other <span className="text-brand-green-500">Real Mithra</span> Ventures
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-2xl overflow-hidden border border-brand-blue-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <img src={p.image} alt={p.title} className="w-full h-44 object-cover" />
                  <div className="p-4">
                    <span className="text-[11px] font-bold text-brand-blue-600">{p.type}</span>
                    <h4 className="text-base font-extrabold text-slate-900 mt-0.5 line-clamp-1">{p.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{p.plotSizes}</p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    to={`/projects/${p.id}`}
                    className="w-full bg-brand-blue-50 hover:bg-brand-green-500 text-brand-blue-700 hover:text-white py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 border border-brand-blue-200"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
