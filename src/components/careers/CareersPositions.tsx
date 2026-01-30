'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, ChevronRight, Briefcase } from 'lucide-react'

const departments = [
  'All Departments',
  'Food & Beverage',
  'Rooms Division',
  'Spa & Wellness',
  'Guest Experience',
  'Marine & Recreation',
  'Engineering',
  'Finance & Admin',
]

const positions = [
  {
    title: 'Executive Chef',
    department: 'Food & Beverage',
    type: 'Full-time',
    location: 'On-site',
    description: 'Lead our culinary team in creating exceptional dining experiences.',
    requirements: ['10+ years experience', 'International cuisine expertise', 'Team leadership'],
  },
  {
    title: 'Spa Therapist',
    department: 'Spa & Wellness',
    type: 'Full-time',
    location: 'On-site',
    description: 'Deliver world-class spa treatments to our discerning guests.',
    requirements: ['3+ years experience', 'Multiple modalities', 'CIDESCO certification preferred'],
  },
  {
    title: 'Guest Relations Manager',
    department: 'Guest Experience',
    type: 'Full-time',
    location: 'On-site',
    description: 'Ensure every guest has a memorable and seamless experience.',
    requirements: ['5+ years luxury hospitality', 'Multilingual preferred', 'Problem-solving skills'],
  },
  {
    title: 'Dive Instructor',
    department: 'Marine & Recreation',
    type: 'Full-time',
    location: 'On-site',
    description: 'Lead diving excursions and certifications in pristine waters.',
    requirements: ['PADI Instructor certification', '3+ years experience', 'Marine biology knowledge'],
  },
  {
    title: 'Butler',
    department: 'Rooms Division',
    type: 'Full-time',
    location: 'On-site',
    description: 'Provide personalized, anticipatory service to villa guests.',
    requirements: ['Butler certification', '5+ years luxury experience', 'Discretion & professionalism'],
  },
  {
    title: 'F&B Service Associate',
    department: 'Food & Beverage',
    type: 'Full-time',
    location: 'On-site',
    description: 'Deliver exceptional dining service across our restaurants.',
    requirements: ['2+ years fine dining', 'Wine knowledge', 'Excellent communication'],
  },
]

export default function CareersPositions() {
  const [selectedDepartment, setSelectedDepartment] = useState('All Departments')
  const [expandedPosition, setExpandedPosition] = useState<string | null>(null)

  const filteredPositions =
    selectedDepartment === 'All Departments'
      ? positions
      : positions.filter((p) => p.department === selectedDepartment)

  return (
    <section id="positions" className="py-24 bg-white">
      <div className="container-luxury">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold-500 text-xs tracking-[0.3em] uppercase">
            Opportunities
          </span>
          <h2 className="font-display text-display-md text-navy-800 mt-4 mb-6">
            Open <span className="italic text-gold-600">Positions</span>
          </h2>
          <p className="text-navy-600 text-lg max-w-2xl mx-auto">
            Explore our current opportunities and find your perfect role at Azure Lagoon.
          </p>
        </motion.div>

        {/* Department Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDepartment(dept)}
              className={`px-4 py-2 text-sm transition-all ${
                selectedDepartment === dept
                  ? 'bg-navy-900 text-white'
                  : 'bg-sand-100 text-navy-600 hover:bg-sand-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Positions List */}
        <div className="max-w-4xl mx-auto space-y-4">
          <AnimatePresence mode="wait">
            {filteredPositions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-sand-50 border border-sand-200 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedPosition(
                      expandedPosition === position.title ? null : position.title
                    )
                  }
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-sand-100 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-display text-xl text-navy-800 mb-2">
                      {position.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-navy-500">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {position.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {position.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {position.location}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-navy-400 transition-transform ${
                      expandedPosition === position.title ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {expandedPosition === position.title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-sand-200"
                    >
                      <div className="p-6 bg-white">
                        <p className="text-navy-600 mb-4">{position.description}</p>
                        <div className="mb-6">
                          <h4 className="text-sm font-medium text-navy-800 mb-2">
                            Requirements:
                          </h4>
                          <ul className="space-y-1">
                            {position.requirements.map((req) => (
                              <li
                                key={req}
                                className="flex items-center gap-2 text-sm text-navy-500"
                              >
                                <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <a
                          href={`mailto:careers@azurelagoon.com?subject=Application: ${position.title}`}
                          className="btn-luxury inline-flex"
                        >
                          <span>Apply Now</span>
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredPositions.length === 0 && (
            <div className="text-center py-12 text-navy-500">
              No positions available in this department at the moment.
            </div>
          )}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 bg-navy-900"
        >
          <h3 className="font-display text-2xl text-white mb-4">
            Don&apos;t see the right fit?
          </h3>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            We&apos;re always looking for talented individuals. Send us your resume
            and we&apos;ll keep you in mind for future opportunities.
          </p>
          <a
            href="mailto:careers@azurelagoon.com"
            className="btn-luxury border-white/30 text-white hover:bg-white hover:text-navy-900"
          >
            <span>Submit Your Resume</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
