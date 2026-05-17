import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';

const Info: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-6 tracking-tight">
                Kontakta oss för en <br />
                <span className="text-green-600">kostnadsfri offert</span>
              </h2>
              <p className="text-xl text-neutral-600 max-w-lg">
                Vi är redo att hjälpa dig med dina trädgårdsprojekt i Mölnbo, Södermanland och Stockholm.
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                {
                  icon: Phone,
                  label: 'Ring oss',
                  value: '076-932 63 62',
                  href: 'tel:0769326362'
                },
                {
                  icon: MapPin,
                  label: 'Adress',
                  value: 'Skolvägen 1Z, 153 60 Mölnbo',
                  href: 'https://maps.google.com/?q=Skolvägen+1Z,+153+60+Mölnbo'
                },
                {
                  icon: Clock,
                  label: 'Öppettider',
                  value: 'Öppet dygnet runt',
                  sub: 'Mån - Sön'
                }
              ].map((item, i) => (
                <motion.a
                  key={i}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-6 group p-4 -ml-4 rounded-2xl hover:bg-white transition-colors"
                >
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-400 mb-1">{item.label}</div>
                    <div className="text-xl font-bold text-neutral-900 group-hover:text-green-600 transition-colors">
                      {item.value}
                    </div>
                    {item.sub && <div className="text-neutral-500 mt-1">{item.sub}</div>}
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden shadow-2xl shadow-neutral-200 h-[500px] lg:h-full bg-neutral-200"
          >
            <img
              src="https://images.unsplash.com/photo-1416872834411-71f158099d4f?q=80&w=2070&auto=format&fit=crop"
              alt="Outdoor workspace"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-green-900/10 mix-blend-multiply" />
            <div className="absolute bottom-10 left-10 right-10 bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-white/40">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="font-semibold text-neutral-900">Vi är nära dig</span>
                </div>
                <div className="text-sm text-neutral-500">Mölnbo & omnejd</div>
              </div>
              <p className="text-neutral-700 mb-6">
                Vi utgår från Mölnbo och täcker hela Södermanland och Stockholmsområdet.
              </p>
              <button className="w-full bg-neutral-900 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-neutral-800 transition-colors">
                Visa på karta <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Info;
