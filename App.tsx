import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Instructor from './components/Instructor';
import Pricing from './components/Pricing';
import EnrollmentForm from './components/EnrollmentForm';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans selection:bg-blue-200 dark:selection:bg-blue-800 selection:text-blue-900 dark:selection:text-white transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <Instructor />
        <Pricing />
        <Testimonials />
        <EnrollmentForm />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;