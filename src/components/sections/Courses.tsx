"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/clay/ClayCard";
import { BookOpen, FlaskConical, Calculator, Trophy, Zap, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const courses = [
  {
    title: "+1 & +2 Science",
    description: "In-depth coaching for Physics, Chemistry, Biology, and Maths with focus on board exams and entrance.",
    icon: FlaskConical,
    color: "from-blue-400 to-blue-600",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "NEET & JEE",
    description: "Expert entrance coaching with regular mock tests and revision.",
    icon: Trophy,
    color: "from-purple-400 to-purple-600",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Commerce",
    description: "Coaching for Accountancy, Business Studies, and Economics.",
    icon: Calculator,
    color: "from-pink-400 to-pink-600",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "SSLC Coaching",
    description: "Comprehensive support for Class 10 students to excel in board exams.",
    icon: BookOpen,
    color: "from-emerald-400 to-emerald-600",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    title: "Crash Courses",
    description: "Last-minute revision and intensive practice for various exams.",
    icon: Zap,
    color: "from-amber-400 to-amber-600",
    span: "md:col-span-2 md:row-span-1",
  },
];

export const Courses = () => {
  return (
    <section id="courses" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-black mb-6"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            Our <span className="clay-text-gradient">Premier</span> Courses
          </h2>
          <p className="text-clay-muted font-medium max-w-2xl mx-auto">
            Choose from our specialized programs designed to help you excel in academics and competitive exams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <ClayCard
              key={idx}
              className={cn("flex flex-col group", course.span)}
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-clayButton transition-transform group-hover:scale-110 bg-gradient-to-br",
                course.color
              )}>
                <course.icon className="text-white" size={32} />
              </div>
              <h3 
                className={cn(
                  "font-black mb-4",
                  course.span.includes("row-span-2") ? "text-3xl" : "text-xl"
                )}
                style={{ fontFamily: 'var(--font-nunito)' }}
              >
                {course.title}
              </h3>
              <p className="text-clay-muted font-medium leading-relaxed">
                {course.description}
              </p>
              
              <div className="mt-auto pt-8">
                <button className="text-clay-accent font-bold flex items-center gap-2 group/btn">
                  Learn More 
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </button>
              </div>
            </ClayCard>
          ))}
        </div>
      </div>
    </section>
  );
};
