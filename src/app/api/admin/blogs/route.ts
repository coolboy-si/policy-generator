// src\app\api\admin\blogs\route.ts
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/src/lib/auth';
import connectDB from '@/src/lib/mongodb';
import Blog from '@/src/models/Blog';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    await connectDB();
    const blogs = await Blog.find().sort({ createdAt: -1 });

    return NextResponse.json({ blogs });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    const { title, slug, content, excerpt, category, published, seo } = await req.json();

    await connectDB();
    const blog = await Blog.create({
      title,
      slug,
      content,
      excerpt,
      category,
      published,
      seo,
      author: decoded.userId
    });

    return NextResponse.json({ blog }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}