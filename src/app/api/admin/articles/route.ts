import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAdminAuth } from '@/lib/auth'

const handler = async (request: NextRequest) => {
  try {
    if (request.method === 'GET') {
      const { searchParams } = new URL(request.url)
      const categoryId = searchParams.get('categoryId')
      const featured = searchParams.get('featured') === 'true'
      const popular = searchParams.get('popular') === 'true'

      const articles = await db.getArticles({
        categoryId: categoryId || undefined,
        featured: featured || undefined,
        popular: popular || undefined
      })

      return NextResponse.json({ success: true, data: articles })
    }

    if (request.method === 'POST') {
      const body = await request.json()
      const article = await db.createArticle(body)
      
      return NextResponse.json({ success: true, data: article }, { status: 201 })
    }

    return NextResponse.json(
      { success: false, error: 'Method not allowed' },
      { status: 405 }
    )
  } catch (error) {
    console.error('Admin articles API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const GET = withAdminAuth(handler)
export const POST = withAdminAuth(handler)