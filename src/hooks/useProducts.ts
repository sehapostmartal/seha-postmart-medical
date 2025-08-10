"use client"

import { useState, useEffect } from "react"

interface Product {
  id: string
  name: string
  nameAr: string
  description: string
  descriptionAr: string
  price: number
  image?: string
  images?: string
  sku?: string
  inStock: boolean
  isFeatured: boolean
  isBestseller: boolean
  category: {
    id: string
    name: string
    nameAr: string
  }
  createdAt: string
  updatedAt: string
}

interface UseProductsOptions {
  categoryId?: string
  featured?: boolean
  bestseller?: boolean
}

export function useProducts(options: UseProductsOptions = {}) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        setError(null)

        const params = new URLSearchParams()
        if (options.categoryId) params.append('categoryId', options.categoryId)
        if (options.featured !== undefined) params.append('featured', options.featured.toString())
        if (options.bestseller !== undefined) params.append('bestseller', options.bestseller.toString())

        const response = await fetch(`/api/products?${params.toString()}`)
        
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data = await response.json()
        
        if (data.success) {
          setProducts(data.data)
        } else {
          throw new Error(data.error || 'Failed to fetch products')
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [options.categoryId, options.featured, options.bestseller])

  return { products, loading, error, refetch: () => {} }
}