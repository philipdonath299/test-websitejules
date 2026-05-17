import React from 'react';
import { motion } from 'framer-motion';
import {
  TreeDeciduous,
  Scissors,
  Trees,
  Axe,
  Trash2,
  Shrub
} from 'lucide-react';

const services = [
  {
    title: 'Trädfällning',
    description: 'Säker och effektiv fällning av alla typer av träd, oavsett storlek eller placering.',
    icon: TreeDeciduous,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2070'
  },
  {
    title: 'Beskärning',
    description: 'Professionell beskärning för att främja trädets hälsa, säkerhet och estetik.',
    icon: Scissors,
    image: 'https://images.unsplash.com/photo-1592150621344-2200ef216da1?auto=format&fit=crop&q=80&w=2070'
  },
  {
    title: 'Uppstamning',
    description: 'Borttagning av de nedersta grenarna för att skapa mer ljus och rymd i trädgården.',
    icon: Trees,
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=2070'
  },
  {
    title: 'Häckklippning',
    description: 'Vi ger din häck den perfekta formen och tätheten den förtjänar.',
    icon: Shrub,
    image: 'https://images.unsplash.com/photo-1598901861213-52ec1900b7bc?auto=format&fit=crop&q=80&w=2070'
  },
  {
    title: 'Klyvning & Uppkapning',
    description: 'Vi hjälper dig att ta hand om ditt fällda träd och förvandla det till ved.',
    icon: Axe,
    image: 'https://images.unsplash.com/photo-1520114878144-6123749968dd?auto=format&fit=crop&q=80&w=2070'
  },
  {
    title: 'Gräsklippning',
    description: 'Regelbunden skötsel av din gräsmatta för ett välvårdat och inbjudande utseende.',
    icon: Trash2,
    image: 'https://images.unsplash.com/photo-1533460004989-cef01064af7c?auto=format&fit=crop&q=80&w=2070'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-green-600 font-semibold mb-4 tracking-wider uppercase text-sm"
          >
            Våra Tjänster
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold text-neutral-900 tracking-tight"
          >
            Allt för din <br /> <span className="text-neutral-500">trädgårds hälsa.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-neutral-50 p-1 hover:bg-neutral-100 transition-all cursor-default"
            >
              <div className="relative h-64 overflow-hidden rounded-2xl mb-8">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl">
                  <service.icon className="w-6 h-6 text-green-600" />
                </div>
              </div>

              <div className="px-6 pb-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                <p className="text-neutral-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
