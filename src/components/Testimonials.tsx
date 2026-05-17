import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Erik Johansson',
    role: 'Villaägare, Mölnbo',
    content: 'Fantastiskt jobb med trädfällningen på vår tomt. Snabbt, säkert och proffsigt bemötande från start till mål.',
    rating: 5
  },
  {
    name: 'Maria Bergström',
    role: 'Trädgårdsentusiast, Södertälje',
    content: 'Beskärningen av våra fruktträd blev precis som vi hoppats. De ser mycket friskare ut nu. Rekommenderas varmt!',
    rating: 5
  },
  {
    name: 'Lars Svensson',
    role: 'Fastighetsägare, Stockholm',
    content: 'Hjälpte oss med häckklippning och gräsklippning under hela sommaren. Alltid punktliga och ett utmärkt resultat.',
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-green-600 font-semibold mb-4 tracking-wider uppercase text-sm"
          >
            Recensioner
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight"
          >
            Vad våra <span className="text-neutral-500">kunder säger.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-neutral-50 p-10 rounded-3xl border border-neutral-100 hover:border-green-100 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <Quote className="absolute top-10 right-10 w-12 h-12 text-neutral-100" />
              <p className="text-xl text-neutral-700 leading-relaxed mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              <div>
                <div className="font-bold text-neutral-900">{testimonial.name}</div>
                <div className="text-neutral-500">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center text-neutral-400 text-sm"
        >
          Recensionerna verifieras inte • <a href="#" className="underline hover:text-neutral-600 transition-colors">Visa alla recensioner på Google</a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
