import { NextRequest, NextResponse } from 'next/server';
import { getArtSpark } from '@/ai/flows/art-spark-flow';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { theme } = body;

    const response = await getArtSpark({ theme });

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('Art Spark Error:', error);
    return NextResponse.json(
      { error: 'The Art Mentor is busy cleaning brushes. Try again!' },
      { status: 500 }
    );
  }
}
