"use client"

import { useState, useEffect } from "react"

interface Category {
  id: string
  name: string
  nameAr: string
  description?: string
  slug: string
  type: 'PRODUCT' | 'ARTICLE'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export function useCategories(type?: 'PRODUCT' | 'ARTICLE') {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams()
        if (type) params.append('type', type)

        const response = await fetch(`/api/categories?${params.toString()}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch categories')
        }

        const data = await response.json()
        
        if (data.success) {
          setCategories(data.data)
        } else {
          throw new Error(data.error || 'Failed to fetch categories')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        console.error('Error fetching categories:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [type])

  return { categories, loading, error, refetch: () => {} }
}