import React, { useState } from 'react'
import { X, AlertCircle } from 'lucide-react'

export default function Banner() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-primary border-b border-secondary px-3 py-2 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1">
            <div className="bg-secondary/20 p-1 rounded-full flex-shrink-0">
              <AlertCircle className="w-4 h-4 text-secondary" />
            </div>
            <div className="flex-1">
              <p className="text-xs sm:text-sm text-white leading-snug">
                <span className="font-bold text-secondary">Notice:</span>{" "}
                <span className="font-medium">This is a RE-MAKE-UP portfolio project for educational purposes.</span>
                <span className="hidden md:inline"> Not affiliated with the official Department of Education.</span>
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="bg-white/10 hover:bg-white/20 p-1 rounded-full transition-all duration-200 flex-shrink-0 group"
            aria-label="Close disclaimer"
          >
            <X className="w-3 h-3 text-white group-hover:rotate-90 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </div>
  )
}