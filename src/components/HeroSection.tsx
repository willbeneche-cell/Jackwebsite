import React from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';

interface HeroSectionProps {
  onContactClick: () => void;
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onContactClick,
  onNavigate,
}) => {
  return (
    <section className="h-screen min-h-[640px] sm:min-h-[700px] flex flex-col justify-between relative overflow-x-clip w-full bg-[#0C0C0C]">
      {/* Navbar */}
      <FadeIn delay={0} y={-20} className="w-full z-20">
        <nav className="flex items-center justify-between w-full px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
          <div className="flex items-center gap-6 sm:gap-10 md:gap-12">
            <button
              onClick={() => onNavigate('about')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit p-0"
            >
              About
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit p-0"
            >
              Price
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit p-0"
            >
              Projects
            </button>
            <button
              onClick={onContactClick}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0 text-inherit font-inherit p-0"
            >
              Contact
            </button>
          </div>
          <div className="text-base sm:text-xl font-black italic tracking-widest text-[#D7E2EA]/90 hidden sm:block">
            JACK // 3D
          </div>
        </nav>
      </FadeIn>

      {/* Hero Heading */}
      <div className="w-full overflow-hidden my-auto relative z-0">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5 select-none">
            Hi, i&apos;m jack
          </h1>
        </FadeIn>
      </div>

      {/* Hero Portrait - Absolutely Centered */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
            alt="Jack Portrait"
            className="w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] h-auto object-cover select-none pointer-events-none filter drop-shadow-2xl"
          />
        </Magnet>
      </FadeIn>

      {/* Bottom Bar */}
      <div className="flex justify-between items-end w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn delay={0.35} y={20} className="flex flex-col gap-3">
          <div className="glass-card px-3.5 py-1.5 rounded-xl inline-flex items-center gap-2.5 w-fit">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse" />
            <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold opacity-80 text-[#D7E2EA]">
              Available Q3/Q4
            </span>
          </div>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            a 3d creator driven by crafting striking and unforgettable projects
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
