"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/clay/ClayCard";
import { EnquiryForm } from "./EnquiryForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div>
            <h2 
              className="text-4xl md:text-5xl font-black mb-8"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Get in <span className="clay-text-gradient">Touch</span> With Us
            </h2>
            <p className="text-clay-muted font-medium text-lg leading-relaxed mb-12 max-w-lg">
              Have questions about our courses or admission process? Reach out to us, and our team will get back to you shortly.
            </p>

            <div className="space-y-8">
              {[
                {
                  icon: MapPin,
                  title: "Location",
                  content: "Near Govt Girls Higher Secondary School, Industrial Estate Road, Manjeri, Kerala – 676121",
                  color: "bg-clay-accent",
                },
                {
                  icon: Phone,
                  title: "Phone",
                  content: "094479 26375",
                  color: "bg-clay-accent-alt",
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: "info@trinitysciencecentre.com",
                  color: "bg-clay-sky",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  content: "Mon - Sat: 9:00 AM - 6:00 PM",
                  color: "bg-clay-success",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center text-white shadow-clayButton flex-shrink-0`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-clay-foreground" style={{ fontFamily: 'var(--font-nunito)' }}>{item.title}</h4>
                    <p className="text-clay-muted font-medium">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="mt-12 w-full h-64 rounded-[40px] overflow-hidden shadow-clayCard border border-white/20">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3914.568321035043!2d76.11581457481067!3d11.115797889053916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba64a7800000001%3A0x6d0c0f86241a221f!2sManjeri%2C%20Kerala!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <ClayCard className="p-10 lg:p-12">
            <h3 
              className="text-2xl font-black mb-8"
              style={{ fontFamily: 'var(--font-nunito)' }}
            >
              Send an Enquiry
            </h3>
            <EnquiryForm />
          </ClayCard>
        </div>
      </div>
    </section>
  );
};
