import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../utils/client';
import { getUserRole } from '../../../../utils/api-action';
import { excludePassword } from '../../../../utils/exclude-password';
//import { encrypt, hash } from '../../../../security';

export async function GET(
  req: Request,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  if (params?.id) {
    const user = await prisma.user.findUnique({
      where: { id: params.id[0] }
    });
    if (user) return NextResponse.json(excludePassword(user));
  }
  return NextResponse.json(
    (await prisma.user.findMany()).map((user) => excludePassword(user))
  );
}

export async function POST(req: Request) {
  return NextResponse.json(
    excludePassword(
      await prisma.user.create({
        data: await req.json()
      })
    )
  );
}

export async function PUT(
  req: NextRequest,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  const data = await req.json();
  const role = await getUserRole(req);
  if (role !== 'ADMIN') delete data.type;
  const id = params?.id[0];
  return NextResponse.json(
    excludePassword(
      await prisma.user.update({
        where: { id },
        data
      })
    )
  );
}

export async function DELETE(
  req: Request,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  if (params?.id) {
    return NextResponse.json(
      excludePassword(
        await prisma.user.delete({
          where: { id: params.id[0] }
        })
      )
    );
  }
}
