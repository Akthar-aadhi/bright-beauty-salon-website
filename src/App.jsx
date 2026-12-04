import { useCallback, useState } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';

export default function App() {
  const [presetService, setPresetService] = useState(null);
  const selectService = useCallback((name) => setPresetService({ name, n: Date.now() }), []);

  return (
    // reducedMotion="user" → framer-motion respects the visitor's prefers-reduced-motion setting.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Services onSelectService={selectService} />
          <WhyChoose />
          <Gallery />
          <Reviews />
          <Booking presetService={presetService} />
          <Contact />
        </main>
        <Footer onSelectService={selectService} />
        <WhatsAppFab />
      </LazyMotion>
    </MotionConfig>
  );
}
