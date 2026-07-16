import React from "react";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";

export function Testimonials({ testimonials }) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-12">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-800 uppercase tracking-tight">
            Recommendations
          </h2>
          <div className="w-12 h-1 bg-accent-blue rounded-full mt-2.5"></div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-50 border border-gray-150 rounded-2xl p-6 flex flex-col justify-between relative hover:border-gray-300 transition-colors shadow-sm"
            >
              {/* Quote Icon Background */}
              <div className="absolute top-4 right-4 text-slate-200">
                <Quote className="w-8 h-8 fill-slate-100" />
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed italic text-left">
                  "{test.quote}"
                </p>
              </div>

              {/* Author footer */}
              <div className="border-t border-slate-200/50 pt-4 mt-6 text-left">
                <div className="font-display font-bold text-xs text-slate-800">
                  {test.author}
                </div>
                <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                  {test.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
