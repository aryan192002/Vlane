import React from 'react'
import { Check } from 'lucide-react'

const steps = ['Your Role', 'Details', 'Requirements', 'Schedule']

export default function FormStepIndicator({ currentStep }) {
  return (
    <div className="mb-10">
      {/* Progress bars */}
      <div className="flex gap-1.5 mb-5">
        {steps.map((_, i) => (
          <div
            key={i}
            className="h-0.5 flex-1 rounded-full transition-all duration-500"
            style={{
              backgroundColor: i <= currentStep ? 'hsl(36,45%,42%)' : 'var(--border)'
            }}
          />
        ))}
      </div>

      {/* Step labels */}
      <div className="flex justify-between">
        {steps.map((label, i) => {
          const isCompleted = i < currentStep
          const isActive = i === currentStep
          return (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-body font-medium transition-all duration-300"
                style={{
                  backgroundColor: isCompleted
                    ? 'hsl(36,45%,42%)'
                    : isActive
                    ? 'transparent'
                    : 'transparent',
                  color: isCompleted
                    ? 'hsl(40,20%,97%)'
                    : isActive
                    ? 'hsl(36,45%,42%)'
                    : 'var(--muted)',
                  border: isCompleted
                    ? 'none'
                    : isActive
                    ? '1px solid hsl(36,45%,42%)'
                    : '1px solid var(--border)'
                }}
              >
                {isCompleted ? <Check className="w-3 h-3" /> : i + 1}
              </div>
              <span
                className="font-body text-[9px] tracking-[0.12em] uppercase hidden sm:block"
                style={{
                  color: isActive
                    ? 'var(--foreground)'
                    : isCompleted
                    ? 'hsl(36,45%,42%)'
                    : 'var(--muted)'
                }}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>

      <p
        className="text-center font-body text-xs mt-3 sm:hidden"
        style={{ color: 'var(--muted)' }}
      >
        Step {currentStep + 1} of {steps.length} — {steps[currentStep]}
      </p>
    </div>
  )
}
