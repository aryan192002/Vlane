import React from 'react'
import { motion } from 'framer-motion'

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
  transition: 'border-color 0.2s',
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <label
        className="font-body text-xs tracking-wider uppercase block"
        style={{ color: 'var(--muted)' }}
      >
        {label}
      </label>
      {children}
    </div>
  )
}

function Input({ ...props }) {
  return (
    <input
      style={inputStyle}
      onFocus={e => { e.currentTarget.style.borderColor = 'hsl(36,45%,42%)' }}
      onBlur={e => { e.currentTarget.style.borderColor = 'var(--border)' }}
      {...props}
    />
  )
}

export default function StepDetails({ formData, onChange }) {
  const isAgent = formData.lead_type === 'real_estate_agent'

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
          Your Details
        </h3>
        <p className="font-body text-sm" style={{ color: 'var(--muted)' }}>
          We'll use this to get in touch with you directly.
        </p>
      </div>

      <Field label="Full Name *">
        <Input
          placeholder="Rajiv Sharma"
          value={formData.full_name}
          onChange={e => onChange('full_name', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Email *">
          <Input
            type="email"
            placeholder="name@company.com"
            value={formData.email}
            onChange={e => onChange('email', e.target.value)}
          />
        </Field>
        <Field label="Phone *">
          <Input
            placeholder="+91 98XXX XXXXX"
            value={formData.phone}
            onChange={e => onChange('phone', e.target.value)}
          />
        </Field>
      </div>

      <Field label={isAgent ? 'Brokerage / Firm' : 'Company Name'}>
        <Input
          placeholder={isAgent ? 'Jones Lang LaSalle' : 'Acme Retail Pvt. Ltd.'}
          value={isAgent ? formData.agent_brokerage : formData.company_name}
          onChange={e => onChange(isAgent ? 'agent_brokerage' : 'company_name', e.target.value)}
        />
      </Field>

      {!isAgent && (
        <Field label="Type of Business">
          <Input
            placeholder="F&B, Retail, Services…"
            value={formData.business_type}
            onChange={e => onChange('business_type', e.target.value)}
          />
        </Field>
      )}

      {isAgent && (
        <Field label="Recent Transactions / Portfolio">
          <Input
            placeholder="Brief note on recent commercial deals"
            value={formData.recent_deals}
            onChange={e => onChange('recent_deals', e.target.value)}
          />
        </Field>
      )}
    </motion.div>
  )
}
