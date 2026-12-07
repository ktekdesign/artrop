import { NextResponse } from 'next/server';
import { prisma } from '../../../../utils/client';

export async function GET(
  req: Request,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  if (params?.id) {
    return NextResponse.json(
      await prisma.customer.findUnique({
        where: { id: params.id[0] }
      })
    );
  }
  return NextResponse.json(await prisma.customer.findMany());
}

export async function POST(req: Request) {
  return NextResponse.json(
    await prisma.customer.create({
      data: await req.json()
    })
  );
}

export async function PUT(
  req: Request,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  const data = await req.json();
  const id = params?.id[0];
  return NextResponse.json(
    await prisma.customer.update({
      where: { id },
      data
    })
  );
}

export async function DELETE(
  req: Request,
  { params: paramsPromise }: { params: Promise<{ id: string[] }> }
) {
  const params = await paramsPromise;
  if (params?.id) {
    return NextResponse.json(
      await prisma.customer.delete({
        where: { id: params.id[0] }
      })
    );
  }
}
