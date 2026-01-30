'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, ZoomIn, ZoomOut, RotateCw } from 'lucide-react'

interface FloorplanModalProps {
  isOpen: boolean
  onClose: () => void
  villa: {
    name: string
    size: string
    floorplanImage?: string
  } | null
}

export default function FloorplanModal({ isOpen, onClose, villa }: FloorplanModalProps) {
  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!villa) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-900/95 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full max-w-5xl bg-white shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-sand-200">
              <div>
                <h3 className="font-display text-2xl text-navy-800">{villa.name}</h3>
                <p className="text-navy-500 text-sm">Floor Plan • {villa.size}</p>
              </div>
              <div className="flex items-center gap-2">
                {/* Zoom Controls */}
                <button
                  className="w-10 h-10 flex items-center justify-center text-navy-500 hover:text-gold-500 hover:bg-sand-100 transition-colors"
                  aria-label="Zoom in"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 flex items-center justify-center text-navy-500 hover:text-gold-500 hover:bg-sand-100 transition-colors"
                  aria-label="Zoom out"
                >
                  <ZoomOut className="w-5 h-5" />
                </button>
                <button
                  className="w-10 h-10 flex items-center justify-center text-navy-500 hover:text-gold-500 hover:bg-sand-100 transition-colors"
                  aria-label="Rotate"
                >
                  <RotateCw className="w-5 h-5" />
                </button>
                <div className="w-px h-6 bg-sand-200 mx-2" />
                <button
                  className="w-10 h-10 flex items-center justify-center text-navy-500 hover:text-gold-500 hover:bg-sand-100 transition-colors"
                  aria-label="Download"
                >
                  <Download className="w-5 h-5" />
                </button>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center text-navy-500 hover:text-white hover:bg-navy-800 transition-colors ml-2"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Floorplan Image */}
            <div className="relative aspect-[16/10] bg-sand-50 overflow-hidden">
              {villa.floorplanImage ? (
                <Image
                  src={villa.floorplanImage}
                  alt={`${villa.name} floor plan`}
                  fill
                  className="object-contain p-8"
                />
              ) : (
                /* Placeholder Floorplan SVG */
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <svg
                    viewBox="0 0 800 500"
                    className="w-full h-full max-w-3xl"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Outer Walls */}
                    <rect
                      x="50"
                      y="50"
                      width="700"
                      height="400"
                      stroke="#0F1C30"
                      strokeWidth="3"
                      fill="none"
                    />

                    {/* Living Area */}
                    <rect
                      x="50"
                      y="50"
                      width="350"
                      height="250"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#F8F6F3"
                    />
                    <text x="180" y="180" className="text-sm" fill="#888">Living Area</text>

                    {/* Bedroom */}
                    <rect
                      x="400"
                      y="50"
                      width="350"
                      height="200"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#F0EBE3"
                    />
                    <text x="530" y="150" className="text-sm" fill="#888">Master Bedroom</text>

                    {/* Bathroom */}
                    <rect
                      x="400"
                      y="250"
                      width="200"
                      height="100"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#E5DDD0"
                    />
                    <text x="455" y="305" className="text-sm" fill="#888">Bathroom</text>

                    {/* Pool Deck */}
                    <rect
                      x="50"
                      y="300"
                      width="350"
                      height="150"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#B8E0E0"
                      fillOpacity="0.3"
                    />
                    <text x="170" y="380" className="text-sm" fill="#888">Pool Deck</text>

                    {/* Pool */}
                    <rect
                      x="100"
                      y="330"
                      width="200"
                      height="80"
                      rx="10"
                      stroke="#1A9898"
                      strokeWidth="2"
                      fill="#8ACCCC"
                      fillOpacity="0.5"
                    />
                    <text x="165" y="375" className="text-xs" fill="#0F5858">Pool</text>

                    {/* Closet */}
                    <rect
                      x="600"
                      y="250"
                      width="150"
                      height="100"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#F0EBE3"
                    />
                    <text x="640" y="305" className="text-sm" fill="#888">Closet</text>

                    {/* Terrace */}
                    <rect
                      x="400"
                      y="350"
                      width="350"
                      height="100"
                      stroke="#0F1C30"
                      strokeWidth="1"
                      fill="#F8F6F3"
                      strokeDasharray="5,5"
                    />
                    <text x="530" y="405" className="text-sm" fill="#888">Sun Terrace</text>

                    {/* Compass */}
                    <g transform="translate(720, 80)">
                      <circle cx="0" cy="0" r="25" stroke="#C9A86C" strokeWidth="1" fill="none" />
                      <text x="0" y="-35" textAnchor="middle" className="text-xs" fill="#C9A86C">N</text>
                      <path d="M0,-20 L5,5 L0,0 L-5,5 Z" fill="#C9A86C" />
                    </g>

                    {/* Scale */}
                    <g transform="translate(100, 470)">
                      <line x1="0" y1="0" x2="100" y2="0" stroke="#0F1C30" strokeWidth="1" />
                      <line x1="0" y1="-5" x2="0" y2="5" stroke="#0F1C30" strokeWidth="1" />
                      <line x1="100" y1="-5" x2="100" y2="5" stroke="#0F1C30" strokeWidth="1" />
                      <text x="50" y="15" textAnchor="middle" className="text-xs" fill="#888">10m</text>
                    </g>
                  </svg>
                </div>
              )}
            </div>

            {/* Footer with Legend */}
            <div className="px-6 py-4 bg-sand-50 border-t border-sand-200">
              <div className="flex flex-wrap items-center gap-6 text-sm text-navy-600">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-sand-100 border border-navy-200" />
                  <span>Living Space</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-sand-200 border border-navy-200" />
                  <span>Bedroom</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-ocean-200/50 border border-ocean-400" />
                  <span>Pool</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-sand-100 border border-navy-200 border-dashed" />
                  <span>Outdoor</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
