import React, { useState } from 'react';
import { X, Send, CheckCircle, Mail, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContactButton } from './ContactButton';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '3D Modeling',
    budget: '$3,000 - $5,000',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setFormData({
        name: '',
        email: '',
        service: '3D Modeling',
        budget: '$3,000 - $5,000',
        message: '',
      });
    }, 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-2xl bg-[#121212] border border-[#D7E2EA]/20 rounded-[32px] p-6 sm:p-10 text-[#D7E2EA] z-10 shadow-2xl my-auto"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-[#1e1e1e] hover:bg-[#2a2a2a] text-[#D7E2EA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <CheckCircle className="w-16 h-16 text-[#B600A8] mb-4" />
                </motion.div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2">
                  Message Received!
                </h3>
                <p className="text-[#D7E2EA]/70 text-sm sm:text-base max-w-md">
                  Thank you for reaching out. Jack will review your project details and respond within 24 hours.
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B600A8]/20 text-[#B600A8] text-xs font-medium uppercase tracking-widest mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    Let&apos;s Work Together
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight hero-heading">
                    Start a Project
                  </h2>
                  <p className="text-[#D7E2EA]/60 text-sm sm:text-base mt-2">
                    Have a vision for 3D modeling, rendering, or motion design? Send a line below.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5 font-medium">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Alex Morgan"
                        className="w-full bg-[#181818] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:outline-none focus:border-[#B600A8] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5 font-medium">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="alex@example.com"
                        className="w-full bg-[#181818] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:outline-none focus:border-[#B600A8] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5 font-medium">
                        Service Required
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full bg-[#181818] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#B600A8] transition-colors cursor-pointer"
                      >
                        <option value="3D Modeling">01 - 3D Modeling</option>
                        <option value="Rendering">02 - Rendering</option>
                        <option value="Motion Design">03 - Motion Design</option>
                        <option value="Branding">04 - Branding</option>
                        <option value="Web Design">05 - Web Design</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5 font-medium">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full bg-[#181818] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-sm text-[#D7E2EA] focus:outline-none focus:border-[#B600A8] transition-colors cursor-pointer"
                      >
                        <option value="< $3,000">&lt; $3,000</option>
                        <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000+">$10,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5 font-medium">
                      Project Details
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell Jack about your project goals, timelines, and visual references..."
                      className="w-full bg-[#181818] border border-[#D7E2EA]/15 rounded-xl p-4 text-sm text-[#D7E2EA] placeholder-[#D7E2EA]/30 focus:outline-none focus:border-[#B600A8] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-between items-center flex-wrap gap-4">
                    <div className="text-xs text-[#D7E2EA]/50 flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#B600A8]" />
                      jack@3dcreator.design
                    </div>
                    <ContactButton label="Send Proposal" className="w-full sm:w-auto" />
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
