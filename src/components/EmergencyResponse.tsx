import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, AlertTriangle } from 'lucide-react';

const EmergencyResponse = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsVisible(scrolled > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Emergency Section */}
      <section className="relative py-24 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-y border-accent-500/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-500/10 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-accent-500/20 rounded-full mb-6 animate-pulse-slow">
              <AlertTriangle size={40} className="text-accent-500" />
            </div>
            
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
              <span className="text-white">Hazards Don't Wait.</span>
              <br />
              <span className="text-accent-500">Neither Do We.</span>
            </h2>
            
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Chemical spills, medical waste, or hazardous materials? Our emergency response team is available 24/7/365.
            </p>

            <motion.a
              href="tel:+1234567890"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 px-12 py-6 bg-accent-500 hover:bg-accent-600 text-white rounded-full text-xl font-bold shadow-2xl shadow-accent-500/50 transition-all"
            >
              <Phone size={28} />
              <span>Call Emergency Line</span>
            </motion.a>

            <div className="mt-12 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-500 mb-2">&lt;15min</div>
                <div className="text-sm text-gray-400">Avg. Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-500 mb-2">24/7</div>
                <div className="text-sm text-gray-400">Always Available</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent-500 mb-2">100%</div>
                <div className="text-sm text-gray-400">Certified Crew</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Floating Emergency Button (Mobile) */}
      <motion.a
        href="tel:+1234567890"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 100 }}
        className="fixed bottom-6 right-6 z-40 md:hidden flex items-center space-x-2 px-6 py-4 bg-accent-500 text-white rounded-full shadow-2xl shadow-accent-500/50 font-bold"
      >
        <Phone size={24} className="animate-pulse" />
        <span>Emergency</span>
      </motion.a>
    </>
  );
};

export default EmergencyResponse;
