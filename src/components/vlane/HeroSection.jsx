import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowDown } from 'lucide-react'

export default function HeroSection({ onScrollToForm }) {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, hsl(220,15%,10%) 0%, hsl(220,12%,14%) 50%, hsl(36,20%,12%) 100%)'
      }}
    >
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Warm accent glow */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 opacity-10 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(36,45%,55%) 0%, transparent 70%)',
          transform: 'translate(30%, 30%)'
        }}
      />
      <div
        className="absolute top-0 left-0 w-64 h-64 opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, hsl(36,45%,55%) 0%, transparent 70%)',
          transform: 'translate(-30%, -30%)'
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 px-6 md:px-12 pt-8 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="font-display text-2xl font-bold tracking-wider"
            style={{ color: 'hsl(40,20%,97%)' }}
          >
            V-LANE
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2"
          style={{ color: 'hsl(40,20%,60%)' }}
        >
          <MapPin className="w-3.5 h-3.5" style={{ color: 'hsl(36,45%,55%)' }} />
          <span className="font-body text-xs tracking-[0.15em] uppercase">
            Vasant Vihar, New Delhi
          </span>
        </motion.div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex items-center px-6 md:px-12 py-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span
              className="font-body text-xs tracking-[0.35em] uppercase"
              style={{ color: 'hsl(36,45%,55%)' }}
            >
              Phase I — Pre-Launch
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] mb-8"
            style={{ color: 'hsl(40,20%,97%)' }}
          >
            A New
            <br />
            <em className="italic" style={{ color: 'hsl(36,45%,60%)' }}>Commercial</em>
            <br />
            Address
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="font-body text-base md:text-lg leading-relaxed max-w-xl mb-10"
            style={{ color: 'hsl(40,20%,60%)' }}
          >
            500 SQM · G+3 · Metro Gate No. 1
            <br />
            Premium flagship spaces for lease in the heart of South Delhi's most coveted commercial corridor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <button
              onClick={onScrollToForm}
              className="group px-8 py-4 font-body text-sm font-medium tracking-[0.1em] uppercase transition-all duration-300"
              style={{
                backgroundColor: 'hsl(36,45%,42%)',
                color: 'hsl(40,20%,97%)',
                border: 'none'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.backgroundColor = 'hsl(36,45%,50%)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.backgroundColor = 'hsl(36,45%,42%)'
              }}
            >
              Register Interest
            </button>

            <div
              className="hidden sm:block w-px h-8"
              style={{ backgroundColor: 'hsl(220,15%,30%)' }}
            />

            <div className="flex items-center gap-6 font-body text-xs" style={{ color: 'hsl(40,20%,45%)' }}>
              <div className="text-center">
                <div className="font-display text-xl font-semibold mb-0.5" style={{ color: 'hsl(40,20%,80%)' }}>4</div>
                <div className="tracking-wider uppercase">Floors</div>
              </div>
              <div className="text-center">
                <div className="font-display text-xl font-semibold mb-0.5" style={{ color: 'hsl(40,20%,80%)' }}>500</div>
                <div className="tracking-wider uppercase">SQM</div>
              </div>
              <div className="text-center">
                <div className="font-display text-xl font-semibold mb-0.5" style={{ color: 'hsl(36,45%,60%)' }}>VV</div>
                <div className="tracking-wider uppercase">Location</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="relative z-10 px-6 md:px-12 pb-8 flex items-center gap-3"
        style={{ color: 'hsl(40,20%,35%)' }}
      >
        <div
          className="w-px h-12"
          style={{ background: 'linear-gradient(to bottom, transparent, hsl(40,20%,35%))' }}
        />
        <span className="font-body text-xs tracking-[0.2em] uppercase">Scroll to explore</span>
      </motion.div>
    </section>
  )
}
