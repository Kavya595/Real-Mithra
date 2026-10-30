import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Check, 
  ArrowRight, 
  Sparkles, 
  Calendar, 
  Layers, 
  FileCheck,
  ChevronRight
} from 'lucide-react';
import { projectsList } from '../data/projectsData';

export default function ProjectsPage({ onOpenFormModal }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Plots & Villas', 'Eco Plots', 'Commercial & Plots', 'Luxury Villas'];

  const filteredProjects = selectedCategory === 'All' 
    ? projectsList 
    : projectsList.filter(p => p.category === selectedCategory);

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white py-14 sm:py-20 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
            Verified Masterplan Developments
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Landmark <span className="text-brand-green-500">Township</span> Projects
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Meticulously planned residential, farm villa, and highway commercial layouts with 100% clear titles, HMDA & DTCP sanctions, and world-class infrastructure.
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
      </section>

      {/* Projects Grid: NO PRICE DETAILS ON CARDS */}
      <section className="py-14 sm:py-20 bg-brand-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-3xl overflow-hidden border border-brand-blue-200/80 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-brand-green-500 text-white text-xs font-bold rounded-lg shadow-sm">
                        {project.badge}
                      </span>
                      <span className="px-3 py-1 bg-white/95 backdrop-blur-md text-brand-blue-800 text-xs font-bold rounded-lg shadow-sm">
                        {project.approval}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 font-medium">
                      <FileCheck className="w-3.5 h-3.5 text-brand-green-400" />
                      <span>{project.status}</span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center justify-between text-xs text-brand-blue-700 font-bold mb-1">
                      <span>{project.type}</span>
                      <span className="text-slate-500">{project.specs.totalArea}</span>
                    </div>

                    <h2 className="text-2xl font-extrabold text-slate-900 group-hover:text-brand-blue-600 transition-colors">
                      {project.title}
                    </h2>

                    <p className="mt-2 text-xs sm:text-sm text-slate-500 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-green-500 flex-shrink-0" />
                      <span>{project.location}</span>
                    </p>

                    <p className="mt-3 text-sm text-slate-600 line-clamp-2">
                      {project.overview}
                    </p>

                    {/* Plot Sizes Banner (No Price Details!) */}
                    <div className="mt-5 p-3.5 rounded-2xl bg-brand-blue-50 border border-brand-blue-100 flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-slate-500 uppercase">Available Plot Sizes</div>
                        <div className="text-base font-extrabold text-brand-blue-800">{project.plotSizes}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[11px] font-bold text-slate-500 uppercase">Sanctioned Roads</div>
                        <div className="text-xs font-bold text-brand-green-600">{project.specs.roadWidths}</div>
                      </div>
                    </div>

                    {/* Key Township Features Checklist */}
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
                </div>

                {/* Card Actions: Prominent View Project Button */}
                <div className="p-6 sm:p-8 pt-0 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    to={`/projects/${project.id}`}
                    className="w-full sm:flex-1 bg-brand-blue-600 hover:bg-brand-blue-700 text-white py-3.5 px-4 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 group/btn"
                  >
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => onOpenFormModal(project.title)}
                    className="w-full sm:w-auto bg-brand-green-500 hover:bg-brand-green-600 text-white py-3.5 px-5 rounded-xl font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Enquire</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="mt-16 bg-gradient-to-r from-brand-blue-700 to-brand-blue-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-extrabold">Require Custom Dimensions or Bulk Commercial Land?</h3>
              <p className="text-brand-blue-100 text-sm max-w-xl">
                Our Senior Land Surveyors provide personalized layout consultations, master plan blueprints, and spot registration support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenFormModal('Custom Dimensions Request')}
              className="bg-brand-green-500 hover:bg-brand-green-600 text-white px-8 py-3.5 rounded-xl font-extrabold text-sm shadow-lg transition-all flex-shrink-0"
            >
              Fill the Form for Expert Advice
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
