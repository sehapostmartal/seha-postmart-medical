import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAdminAuth } from '@/lib/auth'

const handler = async (request: NextRequest) => {
  try {
    if (request.method === 'GET') {
      const { searchParams } = new URL(request.url)
      const categoryId = searchParams.get('categoryId')
      const featured = searchParams.get('featured') === 'true'
      const bestseller = searchParams.get('bestseller') === 'true'

      const products = await db.getProducts({
        categoryId: categoryId || undefined,
        featured: featured || undefined,
        bestseller: bestseller || undefined
      })

      return NextResponse.json({ success: true, data: products })
    }

    if (request.method === 'POST') {
      const body = await request.json()
      const product = await db.createProduct(body)
      
      return NextResponse.json({ success: true, data: product }, { status: 201 })
    }

    return NextResponse.json(
      { success: false, error: 'Method not allowed' },
      { status: 405 }
    )
  } catch (error) {
    console.error('Admin products API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const GET = withAdminAuth(handler)
export const POST = withAdminAuth(handler)