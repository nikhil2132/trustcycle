import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Services: ['Regular Pickup', 'Emergency Service', 'Hazmat Disposal', 'Bulk Waste'],
    Company: ['About Us', 'Our Team', 'Certifications', 'Careers'],
    Support: ['Contact', 'FAQ', 'Privacy Policy', 'Terms of Service'],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold">T</span>
              </div>
              <span className="text-2xl font-display font-bold text-gradient">
                TrustCycle
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Premium waste disposal services with complete transparency. Every disposal verified, every step tracked.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 bg-slate-800 hover:bg-primary-500/20 border border-slate-700 hover:border-primary-500 rounded-lg flex items-center justify-center transition-all"
                    aria-label={social.label}
                  >
                    <Icon size={20} className="text-gray-400 hover:text-primary-400" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-display font-bold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-primary-400 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 pt-12 border-t border-slate-800">
          <div className="flex items-center space-x-3">
            <Phone size={20} className="text-primary-400" />
            <div>
              <p className="text-sm text-gray-500">24/7 Support</p>
              <p className="text-white font-semibold">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Mail size={20} className="text-primary-400" />
            <div>
              <p className="text-sm text-gray-500">Email Us</p>
              <p className="text-white font-semibold">contact@trustcycle.com</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <MapPin size={20} className="text-primary-400" />
            <div>
              <p className="text-sm text-gray-500">Visit Us</p>
              <p className="text-white font-semibold">123 Green St, SF CA</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">
              © {currentYear} TrustCycle. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <a href="#" className="hover:text-primary-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
