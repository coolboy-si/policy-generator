// src\app\api\auth\signup\route.ts
import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/src/lib/mongodb';
import User from '@/src/models/User';
import { hashPassword, generateToken } from '@/src/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    console.log('🔄 Signup attempt started');
    await connectDB();
    console.log('✅ Database connected');

    const body = await req.json();
    console.log('📄 Signup data received:', { name: body.name, email: body.email });
    
    // ✅ SECURITY: Only extract allowed fields, ignore any 'role' field from request
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      );
    }

    const hashedPassword = await hashPassword(password);

    // ✅ SECURITY: Check if email is admin (from environment variable)
    const adminEmails = process.env.ADMIN_EMAILS?.split(',').map(e => e.trim().toLowerCase()) || [];
    const isAdmin = adminEmails.includes(email.toLowerCase());

    const userData = {
      name,
      email,
      password: hashedPassword,
      role: isAdmin ? 'admin' : 'user',
    };
    console.log('📄 Creating user with data:', { name: userData.name, email: userData.email, role: userData.role });
    
    const user = await User.create(userData);
    console.log('✅ User saved to DB:', { id: user._id, name: user.name, email: user.email, role: user.role });

    const token = generateToken(user._id.toString(), user.email, user.role);

    const response = NextResponse.json(
      {
        message: 'User created successfully',
        user: { id: user._id, name: user.name, email: user.email, role: user.role },
      },
      { status: 201 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return response;
  } catch (error: any) {
    console.error('❌ Signup error:', error);
    return NextResponse.json(
      { error: error.message || 'Server error' },
      { status: 500 }
    );
  }
}