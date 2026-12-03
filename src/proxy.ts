import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase-middleware'

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === '/pricing' || pathname === '/pricing/success') {
    return new Response('Pricing is no longer available.', { status: 410 })
  }

  // Keep old checkout requests from reaching Payload's catch-all API route.
  if (pathname === '/api/stripe/create-checkout') {
    return Response.json({ error: 'Checkout is no longer available.' }, { status: 410 })
  }

  return await updateSession(request)
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
