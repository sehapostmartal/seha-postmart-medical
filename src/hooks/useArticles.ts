"use client"

import { useState, useEffect } from "react"

interface Article {
  id: string
  title: string
  titleAr: string
  content: string
  contentAr: string
  excerpt?: string
  excerptAr?: string
  image?: string
  slug: string
  categoryId?: string
  isFeatured: boolean
  isPopular: boolean
  views: number
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string
  createdAt: string
  updatedAt: string
  category?: {
    id: string
    name: string
    nameAr: string
  }
}

interface UseArticlesOptions {
  categoryId?: string
  featured?: boolean
  popular?: boolean
}

export function useArticles(options: UseArticlesOptions = {}) {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams()
        if (options.categoryId) params.append('categoryId', options.categoryId)
        if (options.featured !== undefined) params.append('featured', options.featured.toString())
        if (options.popular !== undefined) params.append('popular', options.popular.toString())

        const response = await fetch(`/api/articles?${params.toString()}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch articles')
        }

        const data = await response.json()
        
        if (data.success) {
          setArticles(data.data)
        } else {
          throw new Error(data.error || 'Failed to fetch articles')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        console.error('Error fetching articles:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [options.categoryId, options.featured, options.popular])

  return { articles, loading, error, refetch: () => {} }
}