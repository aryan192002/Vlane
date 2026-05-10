import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Building } from 'lucide-react'

const roles = [
  { value: 'business_owner', label: 'Business Owner', desc: 'Looking for space for my business', icon: Briefcase },
  { value: 'real_estate_agent', label: 'Real Estate Agent', desc: 'Representing a client or exploring listings', icon: Building },
]

export default function StepRole({ formData, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <h3
        className="font-display text-2xl font-semibold mb-2"
        style={{ color: 'var(--foreground)' }}
      >
        Welcome to VLANE
      </h3>
      <p
        className="font-body text-sm mb-8"
        style={{ color: 'var(--muted)' }}
      >
        Please select your role to help us tailor your experience.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roles.map((role) => {
          const isSelected = formData.lead_type === role.value
          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange('lead_type', role.value)}
              className="group text-left p-6 transition-all duration-300"
              style={{
                border: isSelected ? '2px solid hsl(36,45%,42%)' : '2px solid var(--border)',
                backgroundColor: isSelected ? 'hsl(36,30%,93%)' : 'var(--background)'
              }}
              onMouseEnter={e => {
                if (!isSelected) e.currentTarget.style.borderColor = 'rgba(153,118,66,0.4)'
              }}
              onMouseLeave={e => {
                if (!isSelected) e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              <role.icon
                className="w-6 h-6 mb-4 transition-colors"
                style={{ color: isSelected ? 'hsl(36,45%,42%)' : 'var(--muted)' }}
                strokeWidth={1.5}
              />
              <h4
                className="font-display text-lg font-medium mb-1"
                style={{ color: 'var(--foreground)' }}
              >
                {role.label}
              </h4>
              <p
                className="font-body text-xs"
                style={{ color: 'var(--muted)' }}
              >
                {role.desc}
              </p>
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
