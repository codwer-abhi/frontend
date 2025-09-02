import { NextRequest, NextResponse } from "next/server";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function middleware(_req: NextRequest) {
  // Simplified middleware - let client-side handle auth checks
  // Only handle basic redirects for now
  
  // Allow all routes to pass through
  // Authentication will be handled by client-side components
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};