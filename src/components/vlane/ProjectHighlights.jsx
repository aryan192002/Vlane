import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Sparkles, Clock, Car, Leaf, Wifi } from 'lucide-react'

const highlights = [
  { icon: Shield, title: 'Premium Security', desc: '24/7 surveillance with multi-tier access control for tenants and visitors.' },
  { icon: Sparkles, title: 'Bespoke Interiors', desc: 'Italian marble lobbies and designer-finished spaces curated for flagship brands.' },
  { icon: Clock, title: 'Prime Location', desc: 'Steps from Metro Gate No. 1, minutes from the Diplomatic Enclave.' },
  { icon: Car, title: 'Ample Parking', desc: 'Dedicated basement parking for tenants and visitors with managed access.' },
  { icon: Leaf, title: 'Sustainable Design', desc: 'Energy-efficient systems and green building standards throughout.' },
  { icon: Wifi, title: 'Smart Infrastructure', desc: 'Fiber-optic ready with integrated building management systems.' },
]

export default function ProjectHighlights() {
  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: 'var(--card)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p
            className="font-body text-xs tracking-[0.3em] uppercase mb-3"
            style={{ color: 'hsl(36,45%,42%)' }}
          >
            The Project
          </p>
          <h2
            className="font-display text-3xl md:text-4xl font-semibold"
            style={{ color: 'var(--foreground)' }}
          >
            Crafted for Distinction
          </h2>
          <div
            className="w-12 h-0.5 mx-auto mt-4"
            style={{ backgroundColor: 'hsl(36,45%,42%)' }}
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-8 transition-all duration-500"
              style={{
                border: '1px solid hsl(220,10%,88%)',
                backgroundColor: 'hsl(40,20%,97%)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'hsl(36,45%,42%,0.3)'
                e.currentTarget.style.borderColor = 'rgba(153, 118, 66, 0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'hsl(220,10%,88%)'
              }}
            >
              <item.icon
                className="w-5 h-5 mb-5"
                style={{ color: 'hsl(36,45%,42%)' }}
                strokeWidth={1.5}
              />
              <h3
                className="font-display text-lg font-medium mb-2"
                style={{ color: 'var(--foreground)' }}
              >
                {item.title}
              </h3>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Property specs strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8"
          style={{
            background: 'linear-gradient(135deg, hsl(220,15%,10%), hsl(220,12%,14%))',
          }}
        >
          {[
            { label: 'Total Area', value: '500 SQM' },
            { label: 'Floors Available', value: 'G + 3' },
            { label: 'Location', value: 'Vasant Vihar' },
            { label: 'Possession', value: '2025–26' },
          ].map((spec) => (
            <div key={spec.label} className="text-center">
              <p
                className="font-display text-2xl md:text-3xl font-semibold mb-1"
                style={{ color: 'hsl(40,20%,90%)' }}
              >
                {spec.value}
              </p>
              <p
                className="font-body text-xs tracking-[0.2em] uppercase"
                style={{ color: 'hsl(40,20%,40%)' }}
              >
                {spec.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
