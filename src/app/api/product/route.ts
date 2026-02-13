// PATH: /api/product

import { NextRequest, NextResponse } from 'next/server';

// GET /api/product
export const GET = async (req: NextRequest) => {
  return NextResponse.json({ message: 'GET successfully' });
};

// POST /api/product
export const POST = async () => {
  return new Response('Not FOund', { status: 404 });
};
