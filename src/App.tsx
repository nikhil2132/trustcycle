import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import EmergencyResponse from './components/EmergencyResponse';
import TrustSection from './components/TrustSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <EmergencyResponse />
        <TrustSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
