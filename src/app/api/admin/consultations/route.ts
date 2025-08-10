import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { withAdminAuth } from '@/lib/auth'

const handler = async (request: NextRequest) => {
  try {
    if (request.method === 'GET') {
      const consultations = await db.getConsultations()
      return NextResponse.json({ success: true, data: consultations })
    }

    if (request.method === 'POST') {
      const body = await request.json()
      const consultation = await db.createConsultation(body)
      
      return NextResponse.json({ success: true, data: consultation }, { status: 201 })
    }

    return NextResponse.json(
      { success: false, error: 'Method not allowed' },
      { status: 405 }
    )
  } catch (error) {
    console.error('Admin consultations API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export const GET = withAdminAuth(handler)
export const POST = withAdminAuth(handler)