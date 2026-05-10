import React from 'react'
import { motion } from 'framer-motion'

const selectStyle = {
  width: '100%',
  height: '48px',
  padding: '0 12px',
  fontFamily: 'var(--font-body)',
  fontSize: '14px',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  outline: 'none',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23999' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 14px center',
  cursor: 'pointer',
}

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

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label className="font-body text-xs tracking-wider uppercase block" style={{ color: 'var(--muted)' }}>
        {label}
      </label>
      {children}
    </div>
  )
}

export default function StepRequirements({ formData, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <div>
        <h3 className="font-display text-2xl font-semibold mb-1" style={{ color: 'var(--foreground)' }}>
          Space Requirements
        </h3>
        <p className="font-body text-sm" style={{ color: 'var(--muted)' }}>
          Help us understand what you're looking for.
        </p>
      </div>

      <Field label="Intended Use">
        <input
          style={inputStyle}
          placeholder="Fine dining, flagship retail, offices…"
          value={formData.intended_use}
          onChange={e => onChange('intended_use', e.target.value)}
          onFocus={e => { e.currentTarget.style.borderColor = 'hsl(36,45%,42%)' }}
          onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
        />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Space Required (sq ft)">
          <select
            style={selectStyle}
            value={formData.space_required}
            onChange={e => onChange('space_required', e.target.value)}
          >
            <option value="">Select range</option>
            <option value="500-1000">500 – 1,000 sq ft</option>
            <option value="1000-2000">1,000 – 2,000 sq ft</option>
            <option value="2000-3000">2,000 – 3,000 sq ft</option>
            <option value="3000-5000">3,000 – 5,000 sq ft</option>
            <option value="5000+">5,000+ sq ft</option>
            <option value="entire_floor">Entire Floor</option>
            <option value="custom">Custom / Unsure</option>
          </select>
        </Field>

        <Field label="Preferred Floor">
          <select
            style={selectStyle}
            value={formData.preferred_floor}
            onChange={e => onChange('preferred_floor', e.target.value)}
          >
            <option value="">Select floor</option>
            <option value="ground">Ground Floor</option>
            <option value="first">First Floor</option>
            <option value="second">Second Floor</option>
            <option value="third">Third Floor</option>
            <option value="any">No Preference</option>
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Monthly Budget">
          <input
            style={inputStyle}
            placeholder="e.g. ₹5–10 L / month"
            value={formData.budget_range}
            onChange={e => onChange('budget_range', e.target.value)}
            onFocus={e => { e.currentTarget.style.borderColor = 'hsl(36,45%,42%)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
          />
        </Field>

        <Field label="Timeline">
          <select
            style={selectStyle}
            value={formData.timeline}
            onChange={e => onChange('timeline', e.target.value)}
          >
            <option value="">Select timeline</option>
            <option value="immediate">Immediate</option>
            <option value="1-3_months">1–3 Months</option>
            <option value="3-6_months">3–6 Months</option>
            <option value="6-12_months">6–12 Months</option>
            <option value="exploring">Just Exploring</option>
          </select>
        </Field>
      </div>
    </motion.div>
  )
}
