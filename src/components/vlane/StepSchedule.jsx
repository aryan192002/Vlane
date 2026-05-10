import React from 'react'
import { motion } from 'framer-motion'

export default function StepSchedule({ formData, onChange }) {
  const inputStyle = {
    width: '100%',
    height: '48px',
    padding: '0 12px',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
    color: 'var(--foreground)',
    outline: 'none',
  }

  const textareaStyle = {
    ...inputStyle,
    height: '120px',
    padding: '12px',
    resize: 'none',
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h3 className="font-display text-2xl font-semibold mb-1" style={{ color: 'var(--foreground)' }}>
          Schedule a Viewing
        </h3>
        <p className="font-body text-sm" style={{ color: 'var(--muted)' }}>
          Book an exclusive private viewing of the V-LANE property.
        </p>
      </div>

      {/* Toggle */}
      <div
        className="flex items-center justify-between p-5"
        style={{ border: '1px solid var(--border)', backgroundColor: 'hsl(36,30%,95%)' }}
      >
        <div>
          <p className="font-display text-base font-medium" style={{ color: 'var(--foreground)' }}>
            Book a Private Viewing
          </p>
          <p className="font-body text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
            Experience the space in person with a dedicated tour
          </p>
        </div>

        {/* Custom toggle */}
        <button
          type="button"
          onClick={() => onChange('private_viewing', !formData.private_viewing)}
          className="relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none"
          style={{
            backgroundColor: formData.private_viewing ? 'hsl(36,45%,42%)' : 'var(--border)'
          }}
        >
          <span
            className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200"
            style={{
              transform: formData.private_viewing ? 'translateX(22px)' : 'translateX(2px)'
            }}
          />
        </button>
      </div>

      {formData.private_viewing && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-1.5"
        >
          <label className="font-body text-xs tracking-wider uppercase block" style={{ color: 'var(--muted)' }}>
            Preferred Date
          </label>
          <input
            type="date"
            style={inputStyle}
            value={formData.preferred_date}
            onChange={e => onChange('preferred_date', e.target.value)}
            onFocus={e => { e.currentTarget.style.borderColor = 'hsl(36,45%,42%)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
        </motion.div>
      )}

      <div className="space-y-1.5">
        <label className="font-body text-xs tracking-wider uppercase block" style={{ color: 'var(--muted)' }}>
          Additional Notes
        </label>
        <textarea
          style={textareaStyle}
          placeholder="Any specific requirements, questions, or preferences…"
          value={formData.additional_notes}
          onChange={e => onChange('additional_notes', e.target.value)}
          onFocus={e => { e.currentTarget.style.borderColor = 'hsl(36,45%,42%)' }}
          onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
        />
      </div>
    </motion.div>
  )
}
