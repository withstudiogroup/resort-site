'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  ChevronDown,
  Check,
  Send,
} from 'lucide-react'

const inquiryTypes = [
  'General Inquiry',
  'Reservations',
  'Events & Weddings',
  'Corporate Groups',
  'Press & Media',
  'Partnerships',
  'Careers',
  'Feedback',
]

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.inquiryType) newErrors.inquiryType = 'Please select an inquiry type'
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section className="py-24 bg-white">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center bg-sand-50 p-12"
          >
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-display text-display-sm text-navy-800 mb-4">
              Message Sent
            </h2>
            <p className="text-navy-600 mb-8">
              Thank you for reaching out. Our team will respond to your inquiry
              within 24 hours.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false)
                setFormData({
                  firstName: '',
                  lastName: '',
                  email: '',
                  phone: '',
                  inquiryType: '',
                  message: '',
                })
              }}
              className="btn-luxury"
            >
              <span>Send Another Message</span>
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-white" id="main-content">
      <div className="container-luxury">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
              Send a Message
            </span>
            <h2 className="font-display text-display-md text-navy-800 mt-4 mb-4">
              How can we <span className="italic text-gold-600">help</span>?
            </h2>
            <p className="text-navy-600">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-sand-50 p-8 lg:p-12"
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="firstName" className="block text-sm text-navy-800 font-medium mb-2">
                  <User className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  First Name <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  required
                  value={formData.firstName}
                  onChange={(e) => {
                    setFormData({ ...formData, firstName: e.target.value })
                    if (errors.firstName) setErrors({ ...errors, firstName: '' })
                  }}
                  className={`w-full px-4 py-3 border rounded bg-white focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                    errors.firstName 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                      : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                  }`}
                  placeholder="Your first name"
                  aria-required="true"
                  aria-invalid={!!errors.firstName}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
                {errors.firstName && (
                  <p id="firstName-error" className="text-red-600 text-sm mt-1" role="alert">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm text-navy-800 font-medium mb-2">
                  Last Name <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  required
                  value={formData.lastName}
                  onChange={(e) => {
                    setFormData({ ...formData, lastName: e.target.value })
                    if (errors.lastName) setErrors({ ...errors, lastName: '' })
                  }}
                  className={`w-full px-4 py-3 border rounded bg-white focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                    errors.lastName 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                      : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                  }`}
                  placeholder="Your last name"
                  aria-required="true"
                  aria-invalid={!!errors.lastName}
                  aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                />
                {errors.lastName && (
                  <p id="lastName-error" className="text-red-600 text-sm mt-1" role="alert">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="email" className="block text-sm text-navy-800 font-medium mb-2">
                  <Mail className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  Email Address <span className="text-red-600" aria-label="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value })
                    if (errors.email) setErrors({ ...errors, email: '' })
                  }}
                  className={`w-full px-4 py-3 border rounded bg-white focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                    errors.email 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                      : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                  }`}
                  placeholder="your@email.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-red-600 text-sm mt-1" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm text-navy-800 font-medium mb-2">
                  <Phone className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 border rounded border-navy-200 bg-white focus:outline-none focus:ring-2 focus:border-gold-500 focus:ring-gold-200 transition-colors min-h-[48px]"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="inquiryType" className="block text-sm text-navy-800 font-medium mb-2">
                Inquiry Type <span className="text-red-600" aria-label="required">*</span>
              </label>
              <div className="relative">
                <select
                  id="inquiryType"
                  name="inquiryType"
                  required
                  value={formData.inquiryType}
                  onChange={(e) => {
                    setFormData({ ...formData, inquiryType: e.target.value })
                    if (errors.inquiryType) setErrors({ ...errors, inquiryType: '' })
                  }}
                  className={`w-full px-4 py-3 border rounded bg-white focus:outline-none focus:ring-2 transition-colors appearance-none min-h-[48px] ${
                    errors.inquiryType 
                      ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                      : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                  }`}
                  aria-required="true"
                  aria-invalid={!!errors.inquiryType}
                  aria-describedby={errors.inquiryType ? 'inquiryType-error' : undefined}
                >
                  <option value="">Select inquiry type...</option>
                  {inquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400 pointer-events-none" aria-hidden="true" />
              </div>
              {errors.inquiryType && (
                <p id="inquiryType-error" className="text-red-600 text-sm mt-1" role="alert">
                  {errors.inquiryType}
                </p>
              )}
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm text-navy-800 font-medium mb-2">
                <MessageSquare className="w-4 h-4 inline mr-2" aria-hidden="true" />
                Your Message <span className="text-red-600" aria-label="required">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value })
                  if (errors.message) setErrors({ ...errors, message: '' })
                }}
                rows={6}
                className={`w-full px-4 py-3 border rounded bg-white focus:outline-none focus:ring-2 transition-colors resize-none ${
                  errors.message 
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                    : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                }`}
                placeholder="Tell us how we can assist you..."
                aria-required="true"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error message-help' : 'message-help'}
              />
              <p id="message-help" className="text-navy-500 text-xs mt-1">
                {formData.message.length} characters (minimum 10)
              </p>
              {errors.message && (
                <p id="message-error" className="text-red-600 text-sm mt-1" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-luxury-filled min-w-[200px] flex items-center justify-center gap-2 min-h-[56px] focus:outline-none focus:ring-2 focus:ring-gold-600 focus:ring-offset-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
