import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppFloatingWidget } from './components/WhatsAppFloatingWidget';
import { BookingModal } from './components/BookingModal';
import { LegalModal } from './components/LegalModal';
import { HomePage } from './pages/HomePage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ModalType } from './types';

export default function App() {
  const whatsappNumber = '+229 01 58 00 90 48';
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleOpenModal = (type: ModalType) => {
    setActiveModal(type);
  };

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  return (
    <BrowserRouter>
      <div
        className="min-h-screen font-sans-clean selection:bg-[#C5A059] selection:text-[#08120F]"
        style={{ backgroundColor: 'var(--c-bg-base)', color: 'var(--c-text-soft)' }}
      >
        <Header whatsappNumber={whatsappNumber} onOpenModal={handleOpenModal} />

        <Routes>
          <Route
            path="/"
            element={<HomePage whatsappNumber={whatsappNumber} onOpenModal={handleOpenModal} />}
          />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/blog/:slug"
            element={<BlogPostPage whatsappNumber={whatsappNumber} />}
          />
        </Routes>

        <Footer whatsappNumber={whatsappNumber} onOpenModal={handleOpenModal} />
        <WhatsAppFloatingWidget whatsappNumber={whatsappNumber} />

        {activeModal === 'booking' && (
          <BookingModal whatsappNumber={whatsappNumber} onClose={handleCloseModal} />
        )}

        {(activeModal === 'legalNotice' || activeModal === 'privacyPolicy' || activeModal === 'terms') && (
          <LegalModal type={activeModal} onClose={handleCloseModal} />
        )}
      </div>
    </BrowserRouter>
  );
}
