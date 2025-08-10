import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const consultations = await db.getConsultations()
    return NextResponse.json({ success: true, data: consultations })
  } catch (error) {
    console.error('Error fetching consultations:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch consultations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const consultation = await db.createConsultation(body)
    
    return NextResponse.json({ success: true, data: consultation }, { status: 201 })
  } catch (error) {
    console.error('Error creating consultation:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create consultation' },
      { status: 500 }
    )
  }
}