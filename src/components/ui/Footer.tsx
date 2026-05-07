"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Youtube, Mail, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="pt-24 pb-12 px-6 bg-[#EFEBF5] rounded-t-[60px] mt-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex flex-col">
              <span className="text-3xl font-black text-clay-accent tracking-tight leading-none" style={{ fontFamily: 'var(--font-nunito)' }}>
                TRINITY
              </span>
              <span className="text-xs font-bold text-clay-muted uppercase tracking-[0.2em]">
                Science Centre
              </span>
            </a>
            <p className="text-clay-muted font-medium leading-relaxed">
              Shaping academic excellence since 1997. We empower students with quality coaching and holistic development.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Youtube].map((Icon, idx) => (
                <button key={idx} className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-clay-muted hover:text-clay-accent shadow-clayButton transition-all">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-black mb-8" style={{ fontFamily: 'var(--font-nunito)' }}>Quick Links</h4>
            <ul className="space-y-4">
              {["About Us", "Our Courses", "Faculty", "Results", "Gallery", "Contact"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="text-clay-muted font-medium hover:text-clay-accent transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="text-xl font-black mb-8" style={{ fontFamily: 'var(--font-nunito)' }}>Courses</h4>
            <ul className="space-y-4">
              {["+2 Science", "+2 Commerce", "SSLC Coaching", "NEET Entrance", "JEE Entrance", "Crash Course"].map((item) => (
                <li key={item}>
                  <a href="#courses" className="text-clay-muted font-medium hover:text-clay-accent transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-black mb-8" style={{ fontFamily: 'var(--font-nunito)' }}>Newsletter</h4>
            <p className="text-clay-muted font-medium mb-6">Subscribe to get updates on new batches and results.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full h-14 rounded-2xl bg-white px-6 shadow-clayPressed outline-none focus:ring-4 focus:ring-clay-accent/20"
              />
              <button className="absolute right-2 top-2 h-10 px-6 rounded-xl bg-clay-accent text-white font-bold text-sm shadow-clayButton">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/40 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-clay-muted text-sm font-medium text-center md:text-left">
            © {new Date().getFullYear()} Trinity Science Centre. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-clay-muted text-sm font-medium hover:text-clay-accent">Privacy Policy</a>
            <a href="#" className="text-clay-muted text-sm font-medium hover:text-clay-accent">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
