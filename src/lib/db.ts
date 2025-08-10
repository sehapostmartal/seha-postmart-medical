import { PrismaClient } from '@prisma/client'
import { supabase, supabaseAdmin, isSupabaseConfigured, testSupabaseConnection } from './supabase'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Database adapter that can switch between Prisma (SQLite) and Supabase (PostgreSQL)
export class DatabaseAdapter {
  private useSupabase: boolean

  constructor() {
    this.useSupabase = isSupabaseConfigured()
  }

  // Test database connections
  async testConnection() {
    if (this.useSupabase) {
      return await testSupabaseConnection()
    } else {
      try {
        await prisma.$connect()
        return { success: true, message: 'Prisma connection successful' }
      } catch (error) {
        console.error('Prisma connection test failed:', error)
        return { success: false, message: error instanceof Error ? error.message : 'Unknown error' }
      }
    }
  }

  // Categories
  async getCategories(type?: 'PRODUCT' | 'ARTICLE') {
    if (this.useSupabase) {
      let query = supabase.from('categories').select('*')
      if (type) {
        query = query.eq('type', type)
      }
      const { data, error } = await query
      if (error) throw error
      return data
    } else {
      return await prisma.category.findMany({
        where: type ? { type } : undefined,
        orderBy: { name: 'asc' }
      })
    }
  }

  async createCategory(data: any) {
    if (this.useSupabase) {
      const { data: category, error } = await supabaseAdmin.from('categories').insert(data).select().single()
      if (error) throw error
      return category
    } else {
      return await prisma.category.create({ data })
    }
  }

  // Products
  async getProducts(options?: { categoryId?: string; featured?: boolean; bestseller?: boolean }) {
    if (this.useSupabase) {
      let query = supabase.from('products').select(`
        *,
        category:categories(*)
      `)
      
      if (options?.categoryId) {
        query = query.eq('category_id', options.categoryId)
      }
      if (options?.featured !== undefined) {
        query = query.eq('is_featured', options.featured)
      }
      if (options?.bestseller !== undefined) {
        query = query.eq('is_bestseller', options.bestseller)
      }
      
      const { data, error } = await query
      if (error) throw error
      return data
    } else {
      return await prisma.product.findMany({
        where: {
          categoryId: options?.categoryId,
          isFeatured: options?.featured,
          isBestseller: options?.bestseller
        },
        include: { category: true },
        orderBy: { createdAt: 'desc' }
      })
    }
  }

  async createProduct(data: any) {
    if (this.useSupabase) {
      const { data: product, error } = await supabaseAdmin.from('products').insert(data).select().single()
      if (error) throw error
      return product
    } else {
      return await prisma.product.create({ data })
    }
  }

  // Articles
  async getArticles(options?: { categoryId?: string; featured?: boolean; popular?: boolean }) {
    if (this.useSupabase) {
      let query = supabase.from('articles').select(`
        *,
        category:categories(*)
      `)
      
      if (options?.categoryId) {
        query = query.eq('category_id', options.categoryId)
      }
      if (options?.featured !== undefined) {
        query = query.eq('is_featured', options.featured)
      }
      if (options?.popular !== undefined) {
        query = query.eq('is_popular', options.popular)
      }
      
      const { data, error } = await query.order('created_at', { ascending: false })
      if (error) throw error
      return data
    } else {
      return await prisma.article.findMany({
        where: {
          categoryId: options?.categoryId,
          isFeatured: options?.featured,
          isPopular: options?.popular
        },
        include: { category: true },
        orderBy: { createdAt: 'desc' }
      })
    }
  }

  async createArticle(data: any) {
    if (this.useSupabase) {
      const { data: article, error } = await supabaseAdmin.from('articles').insert(data).select().single()
      if (error) throw error
      return article
    } else {
      return await prisma.article.create({ data })
    }
  }

  // Consultations
  async getConsultations() {
    if (this.useSupabase) {
      const { data, error } = await supabaseAdmin.from('consultations').select(`
        *,
        user:users(*)
      `).order('created_at', { ascending: false })
      if (error) throw error
      return data
    } else {
      return await prisma.consultation.findMany({
        include: { user: true },
        orderBy: { createdAt: 'desc' }
      })
    }
  }

  async createConsultation(data: any) {
    if (this.useSupabase) {
      const { data: consultation, error } = await supabaseAdmin.from('consultations').insert(data).select().single()
      if (error) throw error
      return consultation
    } else {
      return await prisma.consultation.create({ data })
    }
  }

  // Orders
  async getOrders() {
    if (this.useSupabase) {
      const { data, error } = await supabaseAdmin.from('orders').select(`
        *,
        user:users(*),
        items:order_items(
          *,
          product:products(*)
        )
      `).order('created_at', { ascending: false })
      if (error) throw error
      return data
    } else {
      return await prisma.order.findMany({
        include: {
          user: true,
          items: {
            include: { product: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      })
    }
  }

  async createOrder(data: any) {
    if (this.useSupabase) {
      const { data: order, error } = await supabaseAdmin.from('orders').insert(data).select().single()
      if (error) throw error
      return order
    } else {
      return await prisma.order.create({ data })
    }
  }

  // Testimonials
  async getTestimonials() {
    if (this.useSupabase) {
      const { data, error } = await supabase.from('testimonials')
        .select('*')
        .eq('verified', true)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    } else {
      // For now, return mock data for testimonials
      return [
        {
          id: "1",
          name: "أحمد محمد",
          location: "الرياض",
          rating: 5,
          content: "منتجات رائعة وخدمة ممتازة. لاحظت تحسناً كبيراً في صحتي منذ أن بدأت استخدام منتجات DXN.",
          date: new Date().toISOString().split('T')[0],
          verified: true
        },
        {
          id: "2", 
          name: "فاطمة علي",
          location: "جدة",
          rating: 5,
          content: "المقالات الطبية مفيدة جداً ومبنية على أسس علمية. ساعدتني في فهم الكثير عن التغذية الصحية.",
          date: new Date().toISOString().split('T')[0],
          verified: true
        }
      ]
    }
  }

  async createTestimonial(data: any) {
    if (this.useSupabase) {
      const { data: testimonial, error } = await supabaseAdmin.from('testimonials').insert(data).select().single()
      if (error) throw error
      return testimonial
    } else {
      // Mock implementation for SQLite
      return {
        id: Date.now().toString(),
        ...data,
        verified: false,
        createdAt: new Date().toISOString()
      }
    }
  }
}

// Export a singleton instance
export const db = new DatabaseAdapter()