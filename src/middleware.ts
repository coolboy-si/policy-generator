// src\middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

// Route configuration
const PUBLIC_ROUTES = ['/', '/contact', '/blog', '/faq', '/refund-policy', '/cookies-policy'];
const AUTH_ROUTES = ['/auth/login', '/auth/signup'];
const ADMIN_ROUTES = ['/admin'];
const USER_ROUTES = ['/dashboard', '/generate'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('token')?.value;

  // Allow public routes
  if (PUBLIC_ROUTES.some(route => pathname === route || pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Handle authentication routes
  if (AUTH_ROUTES.some(route => pathname.startsWith(route))) {
    return handleAuthRoutes(request, token);
  }

  // Handle admin routes
  if (ADMIN_ROUTES.some(route => pathname.startsWith(route))) {
    return handleAdminRoutes(request, token);
  }

  // Handle user routes
  if (USER_ROUTES.some(route => pathname.startsWith(route))) {
    return handleUserRoutes(request, token);
  }

  return NextResponse.next();
}

// Handle auth pages (login/signup)
function handleAuthRoutes(request: NextRequest, token?: string) {
  if (!token) {
    return NextResponse.next();
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    // Invalid token, clear it and allow access
    const response = NextResponse.next();
    response.cookies.delete('token');
    return response;
  }

  // Redirect logged-in users based on role
  const redirectUrl = decoded.role === 'admin' 
    ? new URL('/admin/dashboard', request.url)
    : new URL('/dashboard', request.url);
  
  return NextResponse.redirect(redirectUrl);
}

// Handle admin routes
function handleAdminRoutes(request: NextRequest, token?: string) {
  // Not logged in → redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  const decoded = verifyToken(token);
  
  // Invalid token → redirect to login
  if (!decoded) {
    const response = NextResponse.redirect(new URL('/auth/login', request.url));
    response.cookies.delete('token');
    return response;
  }

  // Not admin → redirect to user dashboard
  if (decoded.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Admin user → allow access
  return NextResponse.next();
}

// Handle user routes
function handleUserRoutes(request: NextRequest, token?: string) {
  // Not logged in → redirect to login
  if (!token) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  const decoded = verifyToken(token);
  
  // Invalid token → redirect to login
  if (!decoded) {
    const response = NextResponse.redirect(new URL('/auth/login', request.url));
    response.cookies.delete('token');
    return response;
  }

  // Both admin and regular users can access user routes
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/generate/:path*',
    '/auth/:path*',
    '/admin/:path*',
  ],
};