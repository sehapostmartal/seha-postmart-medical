import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const result = await db.testConnection()
    return NextResponse.json(result)
  } catch (error) {
    console.error('Database test error:', error)
    return NextResponse.json(
      { success: false, message: 'Database test failed' },
      { status: 500 }
    )
  }
}