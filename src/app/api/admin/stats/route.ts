import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/src/lib/auth';
import connectDB from '@/src/lib/mongodb';
import User from '@/src/models/User';
import Contact from '@/src/models/Contact';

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

    const totalUsers = await User.countDocuments();
    const totalContacts = await Contact.countDocuments();
    const recentContacts = await Contact.find().sort({ createdAt: -1 }).limit(5);

    return NextResponse.json({
      totalUsers,
      totalContacts,
      recentContacts,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}