/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function Owner() {
  const owners = [
    {
      id: 1,
      name: 'Owner 1',
      role: 'Founder & Creative Director',
      bio: 'Passionate about brewing the perfect cup of coffee with innovative techniques.',
      image: '/images/FedoFoto_GSA.jpeg',
    },
    {
      id: 2,
      name: 'Owner 2',
      role: 'Co-Founder & Operations',
      bio: 'Dedicated to sourcing the finest coffee beans from local farmers across Indonesia.',
      image: '/images/opal.png',
    },
  ];

  return (
    <section id="owners" className="py-32 bg-cream/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-sm uppercase tracking-[0.4em] font-bold text-coffee-medium mb-6">
            Tim Kami
          </h2>
          <h3 className="text-5xl md:text-6xl font-serif text-coffee-dark tracking-tighter">
            Pembuat Kopi di <span className="italic font-light">Balik Layar</span>
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-3xl mx-auto">
          {owners.map((owner, index) => (
            <motion.div
              key={owner.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <div className="relative mb-6 rounded-3xl overflow-hidden aspect-square shadow-lg">
                <img
                  src={owner.image}
                  alt={owner.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-serif text-coffee-dark mb-1">{owner.name}</h4>
                <p className="text-coffee-medium font-bold text-sm uppercase tracking-widest mb-3">
                  {owner.role}
                </p>
                <p className="text-coffee-dark/60 text-sm italic leading-relaxed">
                  {owner.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
