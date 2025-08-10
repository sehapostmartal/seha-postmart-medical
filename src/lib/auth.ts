import { NextRequest, NextResponse } from 'next/server'

export function adminAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { success: false, error: 'Missing or invalid authorization header' },
      { status: 401 }
    )
  }

  const token = authHeader.substring(7)
  const adminSecretKey = process.env.ADMIN_SECRET_KEY

  if (!adminSecretKey || token !== adminSecretKey) {
    return NextResponse.json(
      { success: false, error: 'Invalid admin credentials' },
      { status: 401 }
    )
  }

  return null // No error, authentication successful
}

export function withAdminAuth(handler: (request: NextRequest) => Promise<NextResponse>) {
  return async (request: NextRequest) => {
    const authError = adminAuth(request)
    if (authError) {
      return authError
    }
    return handler(request)
  }
}