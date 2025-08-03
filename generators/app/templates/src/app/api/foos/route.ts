import { NextResponse } from 'next/server';
import { setTimeout } from 'timers/promises';

export async function GET() {
  await setTimeout(3000);
  return Promise.resolve(
    NextResponse.json({
      data: [
        {
          key: 1,
          label: 'foo1'
        },
        {
          key: 2,
          label: 'foo2'
        }
      ]
    })
  );
}

// forces the route handler to be dynamic
export const dynamic = 'force-dynamic';
