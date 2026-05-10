import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../../lib/supabase'
import StepRole from './StepRole'
import StepDetails from './StepDetails'
import StepRequirements from './StepRequirements'
import StepSchedule from './StepSchedule'
import FormStepIndicator from './FormStepIndicator'
import { CheckCircle, AlertCircle } from 'lucide-react'

const TOTAL_STEPS = 4

const initialForm = {
  lead_type: '',
  full_name: '',
  email: '',
  phone: '',
  company_name: '',
  business_type: '',
  intended_use: '',
  space_required: '',
  custom_space: '',
  preferred_floor: '',
  budget_range: '',
  timeline: '',
  agent_brokerage: '',
  recent_deals: '',
  private_viewing: false,
  preferred_date: '',
  additional_notes: '',
}

export default function LeadForm({ formRef }) {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(null)

  const onChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const canProceed = () => {
    if (step === 0) return !!formData.lead_type
    if (step === 1) return formData.full_name && formData.email && formData.phone
    return true
  }

  const next = () => {
    if (step < TOTAL_STEPS - 1 && canProceed()) {
      setStep(s => s + 1)
    }
  }

  const back = () => {
    if (step > 0) setStep(s => s - 1)
  }

  const submit = async () => {
    setSubmitting(true)
    setError(null)

    // Clean up empty strings to null for optional fields
    const payload = Object.fromEntries(
      Object.entries(formData).map(([k, v]) => [k, v === '' ? null : v])
    )

    const { error: sbError } = await supabase.from('leads').insert([payload])

    if (sbError) {
      console.error('Supabase error:', sbError)
      setError('Something went wrong. Please try again or email us directly.')
      setSubmitting(false)
      return
    }

    setSubmitted(true)
    setSubmitting(false)
  }

  if (submitted) {
    return (
      <section
        ref={formRef}
        className="py-24 md:py-32 px-6 md:px-12"
        style={{ backgroundColor: 'var(--background)' }}
      >
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <CheckCircle
              className="w-14 h-14 mx-auto mb-6"
              style={{ color: 'hsl(36,45%,42%)' }}
              strokeWidth={1.5}
            />
            <h2
              className="font-display text-3xl md:text-4xl font-semibold mb-4"
              style={{ color: 'var(--foreground)' }}
            >
              Interest Registered
            </h2>
            <p
              className="font-body text-base leading-relaxed mb-2"
              style={{ color: 'var(--muted)' }}
            >
              Thank you, {formData.full_name}. We've received your enquiry for V-LANE.
            </p>
            <p
              className="font-body text-sm"
              style={{ color: 'var(--muted)' }}
            >
              Our team will be in touch at <strong style={{ color: 'var(--foreground)' }}>{formData.email}</strong> within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={formRef}
      className="py-24 md:py-32 px-6 md:px-12"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

          {/* Left: copy */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p
                className="font-body text-xs tracking-[0.3em] uppercase mb-3"
                style={{ color: 'hsl(36,45%,42%)' }}
              >
                Register Interest
              </p>
              <h2
                className="font-display text-3xl md:text-4xl font-semibold mb-6"
                style={{ color: 'var(--foreground)' }}
              >
                Secure Your Space at V-LANE
              </h2>
              <div
                className="w-12 h-0.5 mb-8"
                style={{ backgroundColor: 'hsl(36,45%,42%)' }}
              />
              <p
                className="font-body text-sm leading-relaxed mb-6"
                style={{ color: 'var(--muted)' }}
              >
                V-LANE is accepting preliminary expressions of interest from established businesses and flagship brands seeking premium commercial space in South Delhi's most strategic location.
              </p>
              <p
                className="font-body text-sm leading-relaxed"
                style={{ color: 'var(--muted)' }}
              >
                Floors are available individually or in combination. This is a rental opportunity — no sale.
              </p>

              <div
                className="mt-10 p-6 border"
                style={{ borderColor: 'var(--border)' }}
              >
                <p
                  className="font-body text-xs tracking-[0.2em] uppercase mb-4"
                  style={{ color: 'var(--muted)' }}
                >
                  Contact Us Directly
                </p>
                <p className="font-body text-sm mb-1" style={{ color: 'var(--foreground)' }}>
                  enquiry@vlane.in
                </p>
                <p className="font-body text-sm" style={{ color: 'var(--foreground)' }}>
                  +91 98XXX XXXXX
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 p-8 md:p-12"
            style={{
              border: '1px solid var(--border)',
              backgroundColor: 'var(--card)'
            }}
          >
            <FormStepIndicator currentStep={step} />

            <AnimatePresence mode="wait">
              {step === 0 && <StepRole key="role" formData={formData} onChange={onChange} />}
              {step === 1 && <StepDetails key="details" formData={formData} onChange={onChange} />}
              {step === 2 && <StepRequirements key="req" formData={formData} onChange={onChange} />}
              {step === 3 && <StepSchedule key="schedule" formData={formData} onChange={onChange} />}
            </AnimatePresence>

            {error && (
              <div
                className="flex items-start gap-3 mt-6 p-4"
                style={{ backgroundColor: 'hsl(0,84%,97%)', border: '1px solid hsl(0,84%,90%)' }}
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'hsl(0,84%,50%)' }} />
                <p className="font-body text-sm" style={{ color: 'hsl(0,60%,40%)' }}>{error}</p>
              </div>
            )}

            <div className="flex items-center justify-between mt-10 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
              <button
                onClick={back}
                disabled={step === 0}
                className="font-body text-sm transition-opacity disabled:opacity-0"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={e => { if (step > 0) e.currentTarget.style.color = 'var(--foreground)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)' }}
              >
                ← Back
              </button>

              {step < TOTAL_STEPS - 1 ? (
                <button
                  onClick={next}
                  disabled={!canProceed()}
                  className="px-8 py-3 font-body text-sm font-medium tracking-[0.1em] uppercase transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'hsl(36,45%,42%)',
                    color: 'hsl(40,20%,97%)',
                    border: 'none'
                  }}
                  onMouseEnter={e => { if (canProceed()) e.currentTarget.style.backgroundColor = 'hsl(36,45%,50%)' }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'hsl(36,45%,42%)' }}
                >
                  Continue
                </button>
              ) : (
                <button
                  onClick={submit}
                  disabled={submitting}
                  className="px-8 py-3 font-body text-sm font-medium tracking-[0.1em] uppercase transition-all duration-200 disabled:opacity-60"
                  style={{
                    backgroundColor: 'hsl(36,45%,42%)',
                    color: 'hsl(40,20%,97%)',
                    border: 'none'
                  }}
                  onMouseEnter={e => { if (!submitting) e.currentTarget.style.backgroundColor = 'hsl(36,45%,50%)' }}
                  onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'hsl(36,45%,42%)' }}
                >
                  {submitting ? 'Submitting…' : 'Register Interest'}
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
