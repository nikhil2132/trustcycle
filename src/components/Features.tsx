import { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, MapPin, CheckCircle, Eye, Shield, Clock } from 'lucide-react';

const Features = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: 'Pickup Scheduled',
      description: 'Your waste is collected on time, every time.',
      icon: MapPin,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Video Verification',
      description: 'Watch your waste being processed in real-time.',
      icon: Video,
      color: 'from-primary-500 to-green-500',
    },
    {
      id: 3,
      title: 'Completion Confirmed',
      description: 'Receive digital proof of proper disposal.',
      icon: CheckCircle,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="services" className="relative py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-gradient">How It Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Complete transparency at every step. See exactly what happens to your waste.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {/* Video Assurance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-effect rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary-500/20 transition-all group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Video size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 text-white">
              Video Assurance
            </h3>
            <p className="text-gray-400 mb-6">
              Every disposal is recorded for your peace of mind. Watch high-quality footage of your package being recycled.
            </p>
            <div className="relative h-48 bg-slate-800 rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Eye size={48} className="text-primary-500 mx-auto mb-2 animate-pulse" />
                  <p className="text-sm text-gray-500">Demo Video Preview</p>
                  <p className="text-xs text-primary-400 mt-2">Verified by Staff Name</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Live Status Demo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-effect rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary-500/20 transition-all"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
              <MapPin size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 text-white">
              Real-Time Tracking
            </h3>
            <p className="text-gray-400 mb-6">
              Track your waste from pickup to processing. Know exactly where it is at all times.
            </p>
            <div className="space-y-3">
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                return (
                  <div
                    key={step.id}
                    onMouseEnter={() => setActiveStep(step.id)}
                    onMouseLeave={() => setActiveStep(null)}
                    className={`relative p-4 rounded-xl cursor-pointer transition-all ${
                      isActive ? 'glass-effect scale-105' : 'bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center`}>
                        <Icon size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-white">{step.title}</h4>
                        {isActive && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="text-sm text-gray-400 mt-1"
                          >
                            {step.description}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Missed Pickup Guarantee */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary-500/20 transition-all group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4 text-white">
              Auto-Recovery Promise
            </h3>
            <p className="text-gray-400 mb-6">
              Missed a pickup? We've got you covered with automatic rescheduling and priority service.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock size={20} className="text-primary-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-white">24-Hour Recovery</h4>
                  <p className="text-sm text-gray-400">Automatic pickup within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle size={20} className="text-primary-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-white">No Extra Charge</h4>
                  <p className="text-sm text-gray-400">Recovery pickups are always free</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield size={20} className="text-primary-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-white">Guaranteed Service</h4>
                  <p className="text-sm text-gray-400">Your satisfaction is our priority</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
