import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Check, 
  ArrowRight, 
  Download, 
  Calendar, 
  Tag, 
  Layers, 
  Maximize2,
  FileCheck,
  Sparkles
} from 'lucide-react';
import { projectsList } from '../data/projectsData';

export default function Projects({ onOpenFormModal }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('On Going Projects');
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  const categories = ['On Going Projects', 'Completed Projects'];

  const filteredProjects = projectsList.filter(p => p.category === selectedCategory);

  const handleDownloadBrochure = (projectName) => {
    alert(`Downloading ${projectName} Official Master Plan & E-Brochure... (PDF)`);
  };

  return (
    <section id="projects" className="py-20 lg:py-28 bg-brand-blue-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-brand-green-500"></span>
            Prime Villa Plot Portfolios
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Landmark <span className="text-brand-green-500">Villa Plot</span> Projects
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            Explore meticulously planned gated villa layouts with guaranteed legal clearance, rapid infrastructure execution, and immense appreciation potential.
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  selectedCategory === category
                    ? 'bg-brand-green-500 text-white shadow-md shadow-brand-green-500/30 scale-105'
                    : 'bg-white text-slate-600 hover:text-brand-blue-700 hover:bg-brand-blue-100/50 border border-brand-blue-200/60'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-8 lg:gap-10">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => navigate(`/projects/${project.id}`)}
              className="bg-white rounded-3xl overflow-hidden border border-brand-blue-200/80 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col group cursor-pointer"
            >
              {/* Project Image Container */}
              <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-brand-green-500 text-white text-xs font-bold rounded-lg shadow-sm">
                    {project.badge}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category & Title */}
                  <div className="flex items-center justify-between text-xs text-brand-blue-700 font-bold mb-1">
                    <span>{project.type}</span>
                    <span className="text-slate-500">{project.plotSizes}</span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-brand-blue-600 transition-colors">
                    {project.title}
                  </h3>

                  {/* Location */}
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                    <span>{project.location}</span>
                  </p>

                  {/* Description */}
                  <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Price Banner */}
                  <div className="mt-5 p-3.5 rounded-2xl bg-brand-blue-50 border border-brand-blue-100 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 uppercase">Starting Price</div>
                      <div className="text-xl font-extrabold text-brand-blue-700">{project.price}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[11px] font-bold text-slate-500 uppercase">Rate</div>
                      <div className="text-sm font-bold text-brand-green-600">{project.pricePerSqYd}</div>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.slice(0, 4).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <span className="w-4 h-4 rounded-full bg-brand-green-100 text-brand-green-600 flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenFormModal(project.title)}
                    className="w-full sm:flex-1 bg-brand-green-500 hover:bg-brand-green-600 text-white py-3 px-4 rounded-xl font-bold text-sm shadow-md shadow-brand-green-500/20 hover:shadow-brand-green-500/35 transition-all flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Site Visit / Enquire</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadBrochure(project.title)}
                    className="w-full sm:w-auto bg-brand-blue-50 hover:bg-brand-blue-100 text-brand-blue-700 border border-brand-blue-200 py-3 px-4 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                    title="Download Brochure"
                  >
                    <Download className="w-4 h-4" />
                    <span>Brochure</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
        ) : (
          <div className="text-center py-16 px-6 bg-white rounded-3xl border border-brand-blue-100 max-w-lg mx-auto shadow-sm">
            <Sparkles className="w-10 h-10 text-brand-green-500 mx-auto mb-3" />
            <h3 className="text-xl font-extrabold text-slate-900">Both Projects are Currently Ongoing</h3>
            <p className="text-sm text-slate-600 mt-2 mb-6">
              Both Dream City and Royal Heights are active, fast-growing gated layouts with villa plots open for spot registration.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('On Going Projects')}
              className="px-6 py-3 bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold text-sm rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
            >
              <span>View On Going Projects (2)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Bottom Banner Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-brand-blue-700 via-brand-blue-600 to-brand-blue-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold">Looking for custom plot dimensions or bulk investments?</h3>
            <p className="text-brand-blue-100 text-sm max-w-xl">
              Our Senior Land Advisors provide free site pickup, spot registration consultation, and customized investment analysis.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenFormModal('Custom Plot / Bulk Investment')}
            className="bg-white hover:bg-brand-green-500 text-brand-blue-800 hover:text-white px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-lg transition-all flex-shrink-0"
          >
            Fill the Form for Expert Advice
          </button>
        </div>

      </div>
    </section>
  );
}
