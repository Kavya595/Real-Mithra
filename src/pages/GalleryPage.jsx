import React, { useState } from 'react';
import { 
  Images, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  Calendar
} from 'lucide-react';
import { galleryImages } from '../data/projectsData';

export default function GalleryPage({ onOpenFormModal }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Dream City', 'Royal Heights'];

  const filteredImages = activeCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (img) => setSelectedImage(img);
  const closeLightbox = () => setSelectedImage(null);

  const nextImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(i => i.id === selectedImage.id);
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  const prevImage = () => {
    if (!selectedImage) return;
    const currentIndex = galleryImages.findIndex(i => i.id === selectedImage.id);
    const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[prevIndex]);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-brand-blue-100/70 via-brand-blue-50 to-white py-14 sm:py-20 border-b border-brand-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Images className="w-3.5 h-3.5 text-brand-green-500" />
            Visual Showcase
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Township & Villa Layout <span className="text-brand-green-500">Gallery</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Take a visual tour of our grand entrance arches, master-planned villa layouts, avenue plantations, landscaped parks, and thriving township infrastructure.
          </p>

          {/* Filter Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-green-500 text-white shadow-md shadow-brand-green-500/30 scale-105'
                    : 'bg-white text-slate-600 hover:text-brand-blue-700 hover:bg-brand-blue-100/50 border border-brand-blue-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14 sm:py-20 bg-brand-blue-50/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item)}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 border border-brand-blue-100 bg-slate-100"
              >
                {item.image.endsWith('.mp4') ? (
                  <>
                    <video
                      src={item.image}
                      poster="/dream-city-card.jpg"
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center text-base font-bold pl-1 shadow-lg">
                        ▶
                      </span>
                    </div>
                  </>
                ) : (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-brand-blue-800 text-[11px] font-extrabold px-2.5 py-1 rounded-md shadow-sm">
                  {item.tag}
                </div>

                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-brand-green-500 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  <ZoomIn className="w-4 h-4" />
                </div>

                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <div className="text-[11px] text-brand-green-400 font-semibold">{item.category}</div>
                  <h3 className="text-sm font-bold text-white truncate">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <button
              type="button"
              onClick={() => onOpenFormModal('Site Visit from Gallery Page')}
              className="bg-brand-green-500 hover:bg-brand-green-600 text-white px-8 py-4 rounded-xl font-extrabold text-sm shadow-lg shadow-brand-green-500/25 transition-all inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Complimentary Weekend Site Visit</span>
            </button>
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20"
            aria-label="Close"
          >
            <X className="w-7 h-7" />
          </button>

          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-20"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            {selectedImage.image.endsWith('.mp4') ? (
              <video
                src={selectedImage.image}
                controls
                autoPlay
                loop
                playsInline
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
              />
            ) : (
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
              />
            )}
            <div className="mt-4 text-center text-white">
              <span className="text-xs font-bold text-brand-green-400 uppercase tracking-widest">{selectedImage.category}</span>
              <h3 className="text-xl font-bold mt-1">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
