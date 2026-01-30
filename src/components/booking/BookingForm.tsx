'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Calendar,
  Users,
  Home,
  Mail,
  Phone,
  User,
  MessageSquare,
  ChevronDown,
  Check,
  Sparkles,
} from 'lucide-react'

const villaCategories = [
  {
    category: 'Private Residences',
    villas: ['Velaa Private Residence', 'Nika Residence'],
  },
  {
    category: 'Family Villas',
    villas: ['Beach Pool House', 'Ocean Pool House'],
  },
  {
    category: 'Romantic Retreats',
    villas: ['The Romantic Residence'],
  },
  {
    category: 'Pool Villas',
    villas: [
      'Sunrise Water Pool Villa',
      'Sunset Deluxe Water Pool Villa',
      'Beach Pool Villa',
      'Deluxe Beach Pool Villa',
    ],
  },
]

const guestOptions = ['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5+ Guests']

const specialRequests = [
  'Honeymoon Package',
  'Anniversary Celebration',
  'Birthday Surprise',
  'Dietary Requirements',
  'Airport Transfer',
  'Early Check-in',
  'Late Check-out',
]

export default function BookingForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    villa: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    requests: [] as string[],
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

    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    if (!formData.villa) newErrors.villa = 'Please select a villa'
    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required'
    if (!formData.checkOut) {
      newErrors.checkOut = 'Check-out date is required'
    } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
      newErrors.checkOut = 'Check-out must be after check-in'
    }
    if (!formData.guests) newErrors.guests = 'Please select number of guests'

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

  const toggleRequest = (request: string) => {
    setFormData((prev) => ({
      ...prev,
      requests: prev.requests.includes(request)
        ? prev.requests.filter((r) => r !== request)
        : [...prev.requests, request],
    }))
  }

  if (isSubmitted) {
    return (
      <section className="py-24 bg-sand-50">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center bg-white p-12 shadow-luxury"
          >
            <div className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h2 className="font-display text-display-sm text-navy-800 mb-4">
              Request Received
            </h2>
            <p className="text-navy-600 mb-8">
              Thank you for your reservation request. Our team will contact you
              within 24 hours to confirm availability and finalize your booking.
            </p>
            <div className="p-6 bg-sand-100 border border-gold-200">
              <p className="text-sm text-navy-500 mb-2">Reservation Reference</p>
              <p className="font-display text-2xl text-navy-800">
                ALR-{Date.now().toString().slice(-8)}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-24 bg-sand-50" id="main-content">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-3 gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="bg-white p-8 shadow-luxury">
                <h3 className="font-display text-2xl text-navy-800 mb-6 flex items-center gap-3">
                  <User className="w-5 h-5 text-gold-500" />
                  Personal Information
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm text-navy-800 font-medium mb-2">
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
                      className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                        errors.firstName 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                          : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                      }`}
                      placeholder="Enter your first name"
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
                      className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                        errors.lastName 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                          : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                      }`}
                      placeholder="Enter your last name"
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
                      className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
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
                      Phone Number <span className="text-red-600" aria-label="required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value })
                        if (errors.phone) setErrors({ ...errors, phone: '' })
                      }}
                      className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                        errors.phone 
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                          : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                      }`}
                      placeholder="+1 (555) 000-0000"
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-red-600 text-sm mt-1" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Stay Details */}
              <div className="bg-white p-8 shadow-luxury">
                <h3 className="font-display text-2xl text-navy-800 mb-6 flex items-center gap-3">
                  <Home className="w-5 h-5 text-gold-500" />
                  Stay Details
                </h3>
                <div className="space-y-6">
                  {/* Villa Selection */}
                  <div>
                    <label htmlFor="villa" className="block text-sm text-navy-800 font-medium mb-2">
                      Select Villa <span className="text-red-600" aria-label="required">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="villa"
                        name="villa"
                        required
                        value={formData.villa}
                        onChange={(e) => {
                          setFormData({ ...formData, villa: e.target.value })
                          if (errors.villa) setErrors({ ...errors, villa: '' })
                        }}
                        className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors appearance-none bg-white min-h-[48px] ${
                          errors.villa 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.villa}
                        aria-describedby={errors.villa ? 'villa-error' : undefined}
                      >
                        <option value="">Choose your villa...</option>
                        {villaCategories.map((cat) => (
                          <optgroup key={cat.category} label={cat.category}>
                            {cat.villas.map((villa) => (
                              <option key={villa} value={villa}>
                                {villa}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400 pointer-events-none" aria-hidden="true" />
                    </div>
                    {errors.villa && (
                      <p id="villa-error" className="text-red-600 text-sm mt-1" role="alert">
                        {errors.villa}
                      </p>
                    )}
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor="checkIn" className="block text-sm text-navy-800 font-medium mb-2">
                        <Calendar className="w-4 h-4 inline mr-2" aria-hidden="true" />
                        Check-in Date <span className="text-red-600" aria-label="required">*</span>
                      </label>
                      <input
                        type="date"
                        id="checkIn"
                        name="checkIn"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.checkIn}
                        onChange={(e) => {
                          setFormData({ ...formData, checkIn: e.target.value })
                          if (errors.checkIn) setErrors({ ...errors, checkIn: '' })
                        }}
                        className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                          errors.checkIn 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.checkIn}
                        aria-describedby={errors.checkIn ? 'checkIn-error' : undefined}
                      />
                      {errors.checkIn && (
                        <p id="checkIn-error" className="text-red-600 text-sm mt-1" role="alert">
                          {errors.checkIn}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="checkOut" className="block text-sm text-navy-800 font-medium mb-2">
                        <Calendar className="w-4 h-4 inline mr-2" aria-hidden="true" />
                        Check-out Date <span className="text-red-600" aria-label="required">*</span>
                      </label>
                      <input
                        type="date"
                        id="checkOut"
                        name="checkOut"
                        required
                        min={formData.checkIn || new Date().toISOString().split('T')[0]}
                        value={formData.checkOut}
                        onChange={(e) => {
                          setFormData({ ...formData, checkOut: e.target.value })
                          if (errors.checkOut) setErrors({ ...errors, checkOut: '' })
                        }}
                        className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors min-h-[48px] ${
                          errors.checkOut 
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                            : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                        }`}
                        aria-required="true"
                        aria-invalid={!!errors.checkOut}
                        aria-describedby={errors.checkOut ? 'checkOut-error' : undefined}
                      />
                      {errors.checkOut && (
                        <p id="checkOut-error" className="text-red-600 text-sm mt-1" role="alert">
                          {errors.checkOut}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-sm text-navy-800 font-medium mb-2">
                        <Users className="w-4 h-4 inline mr-2" aria-hidden="true" />
                        Guests <span className="text-red-600" aria-label="required">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="guests"
                          name="guests"
                          required
                          value={formData.guests}
                          onChange={(e) => {
                            setFormData({ ...formData, guests: e.target.value })
                            if (errors.guests) setErrors({ ...errors, guests: '' })
                          }}
                          className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 transition-colors appearance-none bg-white min-h-[48px] ${
                            errors.guests 
                              ? 'border-red-500 focus:border-red-500 focus:ring-red-200' 
                              : 'border-navy-200 focus:border-gold-500 focus:ring-gold-200'
                          }`}
                          aria-required="true"
                          aria-invalid={!!errors.guests}
                          aria-describedby={errors.guests ? 'guests-error' : undefined}
                        >
                          <option value="">Select...</option>
                          {guestOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-400 pointer-events-none" aria-hidden="true" />
                      </div>
                      {errors.guests && (
                        <p id="guests-error" className="text-red-600 text-sm mt-1" role="alert">
                          {errors.guests}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div className="bg-white p-8 shadow-luxury">
                <h3 className="font-display text-2xl text-navy-800 mb-6 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-gold-500" />
                  Special Requests
                </h3>
                <div className="flex flex-wrap gap-3 mb-6">
                  {specialRequests.map((request) => (
                    <button
                      key={request}
                      type="button"
                      onClick={() => toggleRequest(request)}
                      className={`px-4 py-2 border text-sm transition-all rounded min-h-[44px] min-w-[44px] ${
                        formData.requests.includes(request)
                          ? 'bg-gold-500 border-gold-500 text-white'
                          : 'border-navy-200 text-navy-600 hover:border-gold-500'
                      }`}
                      aria-pressed={formData.requests.includes(request)}
                    >
                      {formData.requests.includes(request) && (
                        <Check className="w-4 h-4 inline mr-2" />
                      )}
                      {request}
                    </button>
                  ))}
                </div>
                <div>
                  <label className="block text-sm text-navy-600 mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Additional Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 border border-navy-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none"
                    placeholder="Tell us about any special occasions, dietary requirements, or preferences..."
                  />
                </div>
              </div>

              {/* Submit */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-luxury-filled min-w-[200px] flex items-center justify-center gap-2 min-h-[56px] focus:outline-none focus:ring-2 focus:ring-gold-600 focus:ring-offset-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Request</span>
                  )}
                </button>
              </div>
            </form>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="bg-navy-900 p-8 text-white">
              <h3 className="font-display text-2xl mb-6">Need Assistance?</h3>
              <p className="text-white/70 text-sm mb-8">
                Our reservations team is available 24/7 to help you plan your
                perfect stay.
              </p>
              <div className="space-y-4">
                <a
                  href="tel:+9601234567"
                  className="flex items-center gap-3 text-white/80 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-5 h-5 text-gold-400" />
                  <span>+960 123 4567</span>
                </a>
                <a
                  href="mailto:reservations@azurelagoon.com"
                  className="flex items-center gap-3 text-white/80 hover:text-gold-400 transition-colors"
                >
                  <Mail className="w-5 h-5 text-gold-400" />
                  <span>reservations@azurelagoon.com</span>
                </a>
              </div>
            </div>

            {/* Guarantee */}
            <div className="bg-white p-8 shadow-luxury border-l-4 border-gold-500">
              <h4 className="font-display text-xl text-navy-800 mb-4">
                Best Rate Guarantee
              </h4>
              <p className="text-navy-600 text-sm">
                Book directly with us and enjoy exclusive benefits including
                complimentary breakfast, room upgrades when available, and early
                check-in/late check-out.
              </p>
            </div>

            {/* Cancellation */}
            <div className="bg-sand-100 p-8">
              <h4 className="font-display text-xl text-navy-800 mb-4">
                Flexible Cancellation
              </h4>
              <p className="text-navy-600 text-sm mb-4">
                Plans change. Cancel up to 14 days before arrival for a full
                refund.
              </p>
              <ul className="text-sm text-navy-500 space-y-2">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                  <span>Free cancellation up to 14 days prior</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                  <span>Date changes subject to availability</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                  <span>Special event bookings may vary</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
