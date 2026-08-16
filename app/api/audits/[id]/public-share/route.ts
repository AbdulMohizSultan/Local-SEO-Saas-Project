import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const audit = await prisma.audit.findUnique({ where: { id: params.id } });
    if (!audit) {
      return NextResponse.json({ error: 'Audit not found.' }, { status: 404 });
    }

    const updated = await prisma.audit.update({
      where: { id: params.id },
      data: {
        publicShareEnabled: !audit.publicShareEnabled,
      },
    });

    return NextResponse.json({
      success: true,
      publicShareEnabled: updated.publicShareEnabled,
      shareToken: updated.shareToken,
      shareUrl: `/report/${updated.shareToken}`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Failed to update share setting.' }, { status: 500 });
  }
}
