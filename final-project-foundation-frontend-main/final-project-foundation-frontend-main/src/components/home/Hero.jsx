import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    tag: "We're AI Builders",
    heading: "Bridging the gap from AI to impact.",
    description: "The most impactful AI isn't bought — it's built. We engineer custom AI solutions for the modern enterprise.",
    cta: "Let's build",
    link: "/ai-solutions",
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
  },
  {
    tag: "Annual Report 2025",
    heading: "Leading in the AI Builder era.",
    description: "See how we delivered strong results while helping clients transform with purpose-built AI.",
    cta: "Read the report",
    link: "/about",
    bgImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
  },
  {
    tag: "Innovation",
    heading: "Fast track to enterprise value.",
    description: "Our global innovation network connects startups, research labs, and enterprises to accelerate breakthroughs.",
    cta: "Learn more",
    link: "/services",
    bgImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop",
  },
  {
    tag: "Research",
    heading: "Driving research with decision AI.",
    description: "How decision intelligence is reshaping R&D, from drug discovery to materials science.",
    cta: "Read the research",
    link: "/blog",
    bgImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop",
  }
];

const tabLabels = [
  "AI Builders: Bridging the gap",
  "2025 Annual Report",
  "Cognizant Innovation Network",
  "Decision AI Research"
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goNext();
          return 0;
        }
        return prev + 1.25; // ~8 seconds per slide (100 / 1.25 * 100ms)
      });
    }, 100);
    return () => clearInterval(interval);
  }, [active, goNext]);

  const slide = slides[active];

  return (
    <section className="relative w-full bg-primary text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bgImage})` }}
            />
            <div className="absolute inset-0 bg-primary/75" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 xl:px-10 pt-28 pb-8">
        <div className="min-h-[420px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="max-w-[720px]"
            >
              {/* Tag */}
              <div className="inline-block bg-accent text-white text-[13px] font-bold px-4 py-1.5 mb-7 uppercase tracking-[0.15em]">
                {slide.tag}
              </div>
              
              {/* Heading */}
              <h1 className="text-[44px] md:text-[56px] lg:text-[64px] font-bold leading-[1.08] mb-6 tracking-[-0.02em]">
                {slide.heading}
              </h1>
              
              {/* Description */}
              <p className="text-[18px] md:text-[20px] text-slate-200 mb-10 leading-[1.6] font-light max-w-[600px]">
                {slide.description}
              </p>
              
              {/* CTA Button - Cognizant style: green, square, uppercase, bold */}
              <Link 
                to={slide.link}
                className="btn-primary"
              >
                {slide.cta}
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide navigation arrows */}
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={goPrev}
            className="w-10 h-10 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={goNext}
            className="w-10 h-10 border border-white/30 flex items-center justify-center hover:bg-white/10 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="ml-3 text-[14px] font-semibold text-slate-300 tracking-wider">
            {String(active + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Bottom Tab Strip */}
      <div className="relative z-20 border-t border-white/15">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4">
            {tabLabels.map((label, index) => (
              <button
                key={index}
                onClick={() => { setActive(index); setProgress(0); }}
                className={`relative text-left px-6 py-5 text-[14px] font-semibold transition-all duration-200 border-r border-white/10 last:border-r-0
                  ${active === index 
                    ? 'bg-white/10 text-white' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }
                `}
              >
                {label}
                {/* Progress bar under active tab */}
                {active === index && (
                  <div className="absolute bottom-0 left-0 h-[3px] bg-accent transition-none" style={{ width: `${progress}%` }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
