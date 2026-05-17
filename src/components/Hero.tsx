import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Clock, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950 pt-20">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/40 to-neutral-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1558905619-15d4a09cfac2?auto=format&fit=crop&q=80&w=2070"
          alt="Lush garden"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Professionella trädgårdstjänster i Sverige
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-bold text-white tracking-tight leading-[1.1] mb-8"
        >
          Skapa din <span className="text-green-500">drömträdgård</span> <br className="hidden md:block" /> med experthjälp.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-neutral-300 mb-12"
        >
          Trädfällning, beskärning och trädgårdsarbeten inom Södermanland och Stockholm. Kostnadsfri offert och personlig service.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto bg-green-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-700 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
          >
            Få gratis offert
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition-all"
          >
            Se våra tjänster
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-10 border-t border-white/10"
        >
          {[
            { icon: ShieldCheck, text: "Fullt försäkrade" },
            { icon: Clock, text: "Öppet dygnet runt" },
            { icon: MapPin, text: "Södermanland & Stockholm" }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-3 text-neutral-400">
              <item.icon className="w-5 h-5 text-green-500" />
              <span className="font-medium">{item.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
