import React, { useEffect } from 'react';
import { HeroSection } from '../components/HeroSection';
import { WhyChooseSection } from '../components/WhyChooseSection';
import { ProblemsSolutionsSection } from '../components/ProblemsSolutionsSection';
import { ServicesSection } from '../components/ServicesSection';
import { ProcessSection } from '../components/ProcessSection';
import { VodunHeritageSection } from '../components/VodunHeritageSection';
import { AboutSection } from '../components/AboutSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { GallerySection } from '../components/GallerySection';
import { FaqSection } from '../components/FaqSection';
import { FinalCtaSection } from '../components/FinalCtaSection';
import { ModalType } from '../types';

interface HomePageProps {
  whatsappNumber: string;
  onOpenModal: (type: ModalType) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ whatsappNumber, onOpenModal }) => {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <main>
      <HeroSection whatsappNumber={whatsappNumber} onOpenModal={onOpenModal} />
      <WhyChooseSection />
      <ProblemsSolutionsSection whatsappNumber={whatsappNumber} />
      <ServicesSection whatsappNumber={whatsappNumber} />
      <ProcessSection whatsappNumber={whatsappNumber} />
      <VodunHeritageSection />
      <AboutSection whatsappNumber={whatsappNumber} />
      <TestimonialsSection whatsappNumber={whatsappNumber} />
      <GallerySection />
      <FaqSection whatsappNumber={whatsappNumber} />
      <FinalCtaSection whatsappNumber={whatsappNumber} onOpenModal={onOpenModal} />
    </main>
  );
};
