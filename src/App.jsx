import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import FloatingActions from './components/FloatingActions';
import ScrollToTop from './components/ScrollToTop';

// Pages
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProject, setModalProject] = useState('Mithra Royal Palm County');

  const handleOpenModal = (projectName) => {
    if (projectName && typeof projectName === 'string') {
      setModalProject(projectName);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-brand-blue-50 text-slate-800 flex flex-col relative selection:bg-brand-green-500 selection:text-white">
        
        {/* Navigation Bar */}
        <Navbar onOpenFormModal={() => handleOpenModal('Navbar General Inquiry')} />

        {/* Multi-Page Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage onOpenFormModal={handleOpenModal} />} />
            <Route path="/projects" element={<ProjectsPage onOpenFormModal={handleOpenModal} />} />
            <Route path="/projects/:id" element={<ProjectDetailPage onOpenFormModal={handleOpenModal} />} />
            <Route path="/about" element={<AboutPage onOpenFormModal={handleOpenModal} />} />
            <Route path="/gallery" element={<GalleryPage onOpenFormModal={handleOpenModal} />} />
            <Route path="/contact" element={<ContactPage onOpenFormModal={handleOpenModal} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer onOpenFormModal={() => handleOpenModal('Footer Inquiry')} />

        {/* Interactive Global Lead Modal */}
        <EnquiryModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          defaultProject={modalProject}
        />

        {/* Floating Actions */}
        <FloatingActions onOpenFormModal={() => handleOpenModal('Floating CTA')} />

      </div>
    </BrowserRouter>
  );
}
