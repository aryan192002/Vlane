import React from 'react'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-16" style={{ backgroundColor: 'var(--foreground)', color: 'hsl(40,20%,50%)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3
              className="font-display text-2xl font-bold mb-4"
              style={{ color: 'hsl(40,20%,97%)' }}
            >
              V-LANE
            </h3>
            <p className="font-body text-sm leading-relaxed" style={{ color: 'hsl(40,20%,40%)' }}>
              A premium new commercial address is coming to Vasant Vihar with curated flagship spaces for lease.
            </p>
          </div>

          <div>
            <h4
              className="font-body text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: 'hsl(40,20%,30%)' }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" style={{ color: 'hsl(36,45%,42%)' }} />
                <span className="font-body text-sm">Metro Gate No. 1, Vasant Vihar, New Delhi 110057</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" style={{ color: 'hsl(36,45%,42%)' }} />
                <span className="font-body text-sm">+91 98XXX XXXXX</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" style={{ color: 'hsl(36,45%,42%)' }} />
                <span className="font-body text-sm">enquiry@vlane.in</span>
              </div>
            </div>
          </div>

          <div>
            <h4
              className="font-body text-xs tracking-[0.2em] uppercase mb-4"
              style={{ color: 'hsl(40,20%,30%)' }}
            >
              The Property
            </h4>
            <ul className="space-y-2 font-body text-sm">
              <li>G+3 Structure · 4 Floors Available</li>
              <li>500 SQM Built-up Area</li>
              <li>Premium Commercial Spaces for Lease</li>
              <li>Vasant Vihar, South Delhi</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: '1px solid hsl(220,15%,18%)' }}
        >
          <p className="font-body text-xs" style={{ color: 'hsl(40,20%,25%)' }}>
            © {new Date().getFullYear()} VLANE. All rights reserved.
          </p>
          <p className="font-body text-xs" style={{ color: 'hsl(40,20%,25%)' }}>
            Crafted with distinction
          </p>
        </div>
      </div>
    </footer>
  )
}
