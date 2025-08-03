import { NextResponse } from 'next/server';
import promClient from 'prom-client';

export async function GET() {
  return new NextResponse(await promClient.register.metrics(), {
    headers: [['Content-type', promClient.register.contentType]]
  });
}

export const revalidate = 0;
