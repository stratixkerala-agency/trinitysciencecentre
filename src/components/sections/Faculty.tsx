"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/clay/ClayCard";
import { GraduationCap, Linkedin, Twitter } from "lucide-react";

const faculty = [
  {
    name: "Dr. Abraham Thomas",
    role: "Senior Physics Faculty",
    bio: "20+ years of experience in entrance coaching and board exams.",
    color: "from-blue-400 to-blue-600",
  },
  {
    name: "Prof. Sarah Kurian",
    role: "Mathematics Expert",
    bio: "Specialist in making complex calculus simple for JEE aspirants.",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "Mr. Rajesh Nair",
    role: "Chemistry HOD",
    bio: "Passionate educator with focus on Organic Chemistry and NEET prep.",
    color: "from-pink-400 to-pink-600",
  },
  {
    name: "Mrs. Lakshmi Menon",
    role: "Biology Specialist",
    bio: "Expert in Botany and Zoology with a track record of top NEET ranks.",
    color: "from-emerald-400 to-emerald-600",
  },
];

export const Faculty = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-black mb-6"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            Meet Our <span className="clay-text-gradient">Expert</span> Faculty
          </h2>
          <p className="text-clay-muted font-medium max-w-2xl mx-auto">
            Our educators are industry veterans dedicated to your success and academic growth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {faculty.map((member, idx) => (
            <ClayCard key={idx} className="flex flex-col items-center text-center group">
              <div className={`w-32 h-32 rounded-full mb-6 bg-gradient-to-br ${member.color} flex items-center justify-center shadow-clayButton transition-transform group-hover:scale-110`}>
                <GraduationCap className="text-white" size={48} />
              </div>
              
              <h3 
                className="text-xl font-black text-clay-foreground mb-2"
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {member.name}
              </h3>
              <p className="text-sm font-bold text-clay-accent uppercase tracking-widest mb-4">
                {member.role}
              </p>
              <p className="text-clay-muted text-sm leading-relaxed mb-6">
                {member.bio}
              </p>

              <div className="mt-auto flex gap-4">
                <button className="p-3 rounded-2xl bg-[#EFEBF5] text-clay-muted hover:text-clay-accent hover:bg-white hover:shadow-clayButton transition-all">
                  <Linkedin size={18} />
                </button>
                <button className="p-3 rounded-2xl bg-[#EFEBF5] text-clay-muted hover:text-clay-accent hover:bg-white hover:shadow-clayButton transition-all">
                  <Twitter size={18} />
                </button>
              </div>
            </ClayCard>
          ))}
        </div>
      </div>
    </section>
  );
};
