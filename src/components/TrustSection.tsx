import { motion } from 'framer-motion';
import { Award, Shield, Star, Clock } from 'lucide-react';

const TrustSection = () => {
  const teamMembers = [
    {
      name: 'Michael Chen',
      role: 'Hazmat Specialist',
      badge: 'Hazmat Certified',
      years: '8-Year Veteran',
      image: 'MC',
    },
    {
      name: 'Sarah Johnson',
      role: 'Operations Lead',
      badge: 'ISO Certified',
      years: '5-Year Veteran',
      image: 'SJ',
    },
    {
      name: 'David Rodriguez',
      role: 'Environmental Tech',
      badge: 'EPA Certified',
      years: '6-Year Veteran',
      image: 'DR',
    },
    {
      name: 'Emily Taylor',
      role: 'Safety Director',
      badge: 'Safety Expert',
      years: '10-Year Veteran',
      image: 'ET',
    },
  ];

  const certifications = [
    'ISO 14001:2015',
    'ISO 9001:2015',
    'OSHA Certified',
    'EPA Licensed',
    'Green Business',
    'Carbon Neutral',
    'Zero Waste',
    'Environmental Partner',
  ];

  return (
    <section id="team" className="relative py-32 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            <span className="text-gradient">Meet Our Team</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Certified professionals dedicated to safe and responsible waste management.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="group glass-effect rounded-2xl p-6 hover:shadow-2xl hover:shadow-primary-500/20 transition-all cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Avatar */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="w-full h-full bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center text-4xl font-bold text-white group-hover:scale-110 transition-transform">
                  {member.image}
                </div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-slate-900 flex items-center justify-center">
                  <Shield size={16} className="text-white" />
                </div>
              </div>

              {/* Info */}
              <div className="text-center">
                <h3 className="text-xl font-display font-bold text-white mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-400 text-sm mb-4">{member.role}</p>

                {/* Badges */}
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 bg-primary-500/20 text-primary-300 px-3 py-1 rounded-full text-xs font-semibold">
                    <Award size={14} />
                    <span>{member.badge}</span>
                  </div>
                  <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-semibold ml-2">
                    <Star size={14} />
                    <span>{member.years}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <h3 className="text-3xl font-display font-bold text-center mb-8 text-white">
            Certifications & Partnerships
          </h3>
          
          <div className="relative overflow-hidden glass-effect rounded-2xl p-8">
            <div className="flex animate-marquee space-x-8">
              {[...certifications, ...certifications].map((cert, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center space-x-3 bg-slate-800 px-6 py-4 rounded-xl border border-primary-500/20 hover:border-primary-500/50 transition-colors"
                >
                  <Shield size={24} className="text-primary-500" />
                  <span className="text-white font-semibold whitespace-nowrap">
                    {cert}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { icon: Clock, value: '10+', label: 'Years Experience' },
            { icon: Shield, value: '500K+', label: 'Safe Disposals' },
            { icon: Award, value: '15+', label: 'Certifications' },
            { icon: Star, value: '4.9', label: 'Customer Rating' },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500/20 rounded-xl mb-4">
                  <Icon size={32} className="text-primary-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Add marquee animation */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustSection;
