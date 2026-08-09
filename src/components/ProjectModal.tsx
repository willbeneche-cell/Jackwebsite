import React from 'react';
import { X, ExternalLink, Box, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LiveProjectButton } from './LiveProjectButton';

interface ProjectModalProps {
  project: {
    number: string;
    name: string;
    category: string;
    col1Image1: string;
    col1Image2: string;
    col2Image: string;
  } | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContactClick,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative w-full max-w-4xl bg-[#0F0F0F] border border-[#D7E2EA]/20 rounded-[36px] sm:rounded-[48px] p-6 sm:p-10 text-[#D7E2EA] z-10 shadow-2xl my-auto max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2.5 rounded-full bg-[#1e1e1e] hover:bg-[#2a2a2a] text-[#D7E2EA] transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="mb-8 pr-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[#B600A8] font-black text-xl sm:text-2xl">
                {project.number}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#D7E2EA]/10 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/80">
                {project.category}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight hero-heading">
              {project.name}
            </h2>
          </div>

          {/* Image Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="rounded-[28px] overflow-hidden border border-[#D7E2EA]/10 h-[260px] sm:h-[320px]">
              <img
                src={project.col2Image}
                alt={project.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-2 gap-4 h-[260px] sm:h-[320px]">
              <div className="rounded-[24px] overflow-hidden border border-[#D7E2EA]/10 h-full">
                <img
                  src={project.col1Image1}
                  alt={`${project.name} detail 1`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[24px] overflow-hidden border border-[#D7E2EA]/10 h-full">
                <img
                  src={project.col1Image2}
                  alt={`${project.name} detail 2`}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Highlights & Description */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#161616] rounded-[28px] p-6 mb-8 border border-[#D7E2EA]/10">
            <div>
              <div className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
                Deliverables
              </div>
              <div className="text-sm font-medium text-[#D7E2EA]">
                3D Assets, Motion Renders, Interactive WebGL Scene
              </div>
            </div>
            <div>
              <div className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
                Tools Used
              </div>
              <div className="text-sm font-medium text-[#D7E2EA]">
                Blender, Cinema 4D, Octane, Three.js
              </div>
            </div>
            <div>
              <div className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
                Project Status
              </div>
              <div className="text-sm font-medium text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Live in Production
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#D7E2EA]/10">
            <p className="text-xs sm:text-sm text-[#D7E2EA]/60 text-center sm:text-left">
              Want similar 3D visuals crafted for your brand?
            </p>
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="rounded-full px-6 py-3 bg-[#D7E2EA] text-[#0C0C0C] font-medium text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-colors cursor-pointer"
              >
                Inquire Like This
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
