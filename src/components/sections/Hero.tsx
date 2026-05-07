"use client";

import { motion } from "framer-motion";
import { ClayButton } from "@/components/clay/ClayButton";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full shadow-clayCard mb-8 border border-white/20">
            <Sparkles className="text-clay-accent" size={16} />
            <span className="text-xs font-black text-clay-muted uppercase tracking-widest">
              Established 1997
            </span>
          </div>

          <h1 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tight mb-8"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            Shaping <br />
            <span className="clay-text-gradient">Academic</span> <br />
            Excellence.
          </h1>

          <p className="text-lg md:text-xl text-clay-muted font-medium leading-relaxed max-w-xl mb-10">
            One of the most trusted tuition and entrance coaching institutes in Manjeri. 
            Empowering students to achieve their dreams for over 25 years.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <ClayButton size="lg" className="sm:px-12">
              Explore Courses
            </ClayButton>
            <ClayButton variant="secondary" size="lg" className="sm:px-12">
              Get Admission
            </ClayButton>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className="w-12 h-12 rounded-full border-4 border-clay-canvas bg-[#CDC6D9] shadow-clayCard overflow-hidden"
                />
              ))}
            </div>
            <div className="text-sm font-bold text-clay-muted">
              <span className="text-clay-accent">10,000+</span> Students Guided
            </div>
          </div>
        </motion.div>

        {/* Right Content - Abstract 3D Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="relative w-full h-full max-w-[500px]">
            {/* Main Orb */}
            <motion.div
              animate={{ 
                y: [0, -30, 0],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-br from-clay-accent to-clay-accent-alt rounded-[60px] shadow-claySurface flex items-center justify-center p-12 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.4),transparent)]" />
              <div className="relative z-10 text-center">
                <span className="block text-8xl font-black text-white leading-none">A+</span>
                <span className="block text-lg font-bold text-white/80 uppercase tracking-widest mt-4">Top Results</span>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-clay-sky rounded-[32px] shadow-clayCard flex items-center justify-center text-white"
            >
              <span className="text-4xl font-black">25+</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/80 backdrop-blur-xl rounded-[48px] shadow-clayCard flex flex-col items-center justify-center text-clay-accent"
            >
              <span className="text-2xl font-black">Manjeri</span>
              <span className="text-xs font-bold text-clay-muted uppercase tracking-widest">Location</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
