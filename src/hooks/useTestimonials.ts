"use client"

import { useState, useEffect } from "react"

interface Testimonial {
  id: string
  name: string
  location?: string
  rating: number
  content: string
  date?: string
  verified: boolean
  createdAt: string
}

export function useTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/api/testimonials')
        
        if (!response.ok) {
          throw new Error('Failed to fetch testimonials')
        }

        const data = await response.json()
        
        if (data.success) {
          setTestimonials(data.data)
        } else {
          throw new Error(data.error || 'Failed to fetch testimonials')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        console.error('Error fetching testimonials:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchTestimonials()
  }, [])

  return { testimonials, loading, error, refetch: () => {} }
}