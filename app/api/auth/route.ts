import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashPassword, verifyPassword, signToken, getCurrentUser } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, email, password, name } = body;

    if (action === 'register') {
      if (!email || !password || !name) {
        return NextResponse.json({ error: 'Email, password, and name are required.' }, { status: 400 });
      }

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) {
        return NextResponse.json({ error: 'User with this email already exists.' }, { status: 400 });
      }

      // Create default organization
      const org = await prisma.organization.create({
        data: {
          name: `${name}'s Agency`,
          plan: 'PRO',
          auditAllowance: 50,
        },
      });

      // Create user
      const user = await prisma.user.create({
        data: {
          email,
          name,
          passwordHash: hashPassword(password),
          organizationId: org.id,
          role: email.includes('admin') ? 'ADMIN' : 'USER',
        },
      });

      const session = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        organizationId: org.id,
      };

      const token = signToken(session);
      cookies().set('localrank_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      return NextResponse.json({ success: true, user: session });
    }

    if (action === 'login') {
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
      }

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !verifyPassword(password, user.passwordHash)) {
        return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
      }

      const session = {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        organizationId: user.organizationId || undefined,
      };

      const token = signToken(session);
      cookies().set('localrank_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        path: '/',
        maxAge: 60 * 60 * 24 * 7,
      });

      return NextResponse.json({ success: true, user: session });
    }

    if (action === 'logout') {
      cookies().delete('localrank_session');
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action.' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Authentication error.' }, { status: 500 });
  }
}
