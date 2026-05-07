import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { BlobBackground } from "@/components/clay/BlobBackground";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Courses } from "@/components/sections/Courses";
import { Faculty } from "@/components/sections/Faculty";
import { Contact } from "@/components/sections/Contact";
import { ClayCard } from "@/components/clay/ClayCard";
import { Award, Star, Users, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      <BlobBackground />
      <Navbar />
      
      <Hero />

      {/* Stats Section */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded", value: "1997", icon: Award },
            { label: "Success Rate", value: "98%", icon: Star },
            { label: "Expert Faculty", value: "25+", icon: Users },
            { label: "Students", value: "10k+", icon: CheckCircle },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-white shadow-clayButton flex items-center justify-center text-clay-accent mb-4">
                <stat.icon size={28} />
              </div>
              <span className="text-3xl font-black text-clay-foreground" style={{ fontFamily: 'var(--font-nunito)' }}>{stat.value}</span>
              <span className="text-sm font-bold text-clay-muted uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <About />
      
      <Courses />

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 
                  className="text-4xl md:text-5xl font-black mb-8"
                  style={{ fontFamily: 'var(--font-nunito)' }}
                >
                  Why Choose <br />
                  <span className="clay-text-gradient">Trinity</span> Science Centre?
                </h2>
                <div className="space-y-6">
                  {[
                    { title: "Personalized Attention", desc: "Small batch sizes to ensure every student gets individual guidance." },
                    { title: "Experienced Mentors", desc: "Faculty with decades of experience in entrance and board exams." },
                    { title: "Regular Assessments", desc: "Weekly tests and mock exams to track progress effectively." },
                    { title: "Motivational Sessions", desc: "Regular sessions to keep students focused and inspired." }
                  ].map((feature, idx) => (
                    <ClayCard key={idx} className="p-6">
                       <h4 className="text-xl font-black text-clay-foreground mb-2" style={{ fontFamily: 'var(--font-nunito)' }}>{feature.title}</h4>
                       <p className="text-clay-muted font-medium">{feature.desc}</p>
                    </ClayCard>
                  ))}
                </div>
             </div>
             <div className="relative">
                <div className="aspect-square rounded-[60px] bg-gradient-to-br from-clay-accent to-clay-accent-alt shadow-claySurface flex items-center justify-center p-20">
                   <div className="relative z-10 text-center">
                      <span className="text-9xl font-black text-white leading-none">#1</span>
                      <p className="text-2xl font-bold text-white/80 mt-4">Coaching in Manjeri</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <Faculty />

      {/* FAQ Section */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 
            className="text-4xl md:text-5xl font-black mb-16 text-center"
            style={{ fontFamily: 'var(--font-nunito)' }}
          >
            Frequently Asked <span className="clay-text-gradient">Questions</span>
          </h2>
          <div className="space-y-6">
            {[
              { q: "What courses do you offer?", a: "We offer SSLC, +1 & +2 (Science & Commerce), NEET, JEE, and Crash Courses." },
              { q: "Where is the centre located?", a: "We are located near Govt Girls HSS, Industrial Estate Road, Manjeri, Malappuram." },
              { q: "Do you provide online classes?", a: "Yes, we offer hybrid learning options with recorded sessions for revision." },
              { q: "How do I register for admission?", a: "You can use the enquiry form below or visit our centre directly." }
            ].map((faq, idx) => (
              <ClayCard key={idx} className="p-8">
                 <h4 className="text-lg font-black text-clay-foreground mb-4" style={{ fontFamily: 'var(--font-nunito)' }}>{faq.q}</h4>
                 <p className="text-clay-muted font-medium">{faq.a}</p>
              </ClayCard>
            ))}
          </div>
        </div>
      </section>

      <Contact />

      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
