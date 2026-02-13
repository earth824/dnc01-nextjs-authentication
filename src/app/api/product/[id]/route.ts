import { NextRequest, NextResponse } from 'next/server';

// PUT /product/:id
export const PUT = async (
  req: NextRequest,
  ctx: RouteContext<'/product/[id]'>
) => {
  const { id } = await ctx.params;
  const jsonBudy = await req.json();
  const body = await req.formData();
  return NextResponse.json('/');
};
