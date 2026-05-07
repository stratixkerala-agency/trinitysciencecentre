"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/clay/ClayCard";
import { CheckCircle2 } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative bg-white/30 backdrop-blur-sm rounded-[60px] mx-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side - Image/Visual */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square bg-gradient-to-br from-[#EFEBF5] to-white rounded-[60px] shadow-claySurface relative overflow-hidden flex items-center justify-center"
          >
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.05),transparent)]" />
             <div className="text-center p-12">
               <span className="text-9xl font-black text-clay-accent opacity-20">25+</span>
               <p className="text-2xl font-black text-clay-muted -mt-8">Years of Legacy</p>
             </div>
          </motion.div>
          
          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -bottom-6 -right-6 md:right-10 bg-white p-6 rounded-[32px] shadow-clayCard border border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-clay-success/10 rounded-2xl flex items-center justify-center text-clay-success">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <p className="font-black text-clay-foreground leading-tight">ISO Certified</p>
                <p className="text-xs text-clay-muted font-bold uppercase tracking-wider">Quality Coaching</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side - Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 
            className="text-4xl md:text-5xl font-black mb-8"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            A Journey of <span className="clay-text-gradient">Academic</span> Excellence
          </h2>
          
          <div className="space-y-6 text-clay-muted font-medium text-lg leading-relaxed">
            <p>
              Established in 1997-98, Trinity Science Centre has stood as a beacon of quality education in Manjeri for over two decades. We believe that every student has the potential for excellence when provided with the right guidance and environment.
            </p>
            <p>
              Our institute specializes in high-quality coaching for +1 & +2 Science & Commerce, SSLC, NEET, and Engineering Entrance exams. We combine traditional teaching values with modern methodologies to ensure our students stay ahead.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            {[
              "Experienced Faculty",
              "Regular Mock Tests",
              "Revision Classes",
              "Motivational Sessions",
              "Doubt Clearing Cells",
              "Parent-Teacher Meet"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-clay-accent/10 flex items-center justify-center text-clay-accent flex-shrink-0">
                  <CheckCircle2 size={14} />
                </div>
                <span className="font-bold text-clay-foreground">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
