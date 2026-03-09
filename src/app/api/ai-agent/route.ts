import { NextRequest, NextResponse } from 'next/server';
import { aiStudyBuddyChat } from '@/ai/flows/ai-study-buddy-chat';

/**
 * Secure API route for the AI Learning Agent.
 * This route wraps the Genkit flow to ensure the environment keys are handled server-side.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history } = body;

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Call the Genkit flow with the user's input and history
    const response = await aiStudyBuddyChat({ 
      question: message,
      history: history || []
    });

    return NextResponse.json(response);
  } catch (error: any) {
    console.error('AI Agent Error:', error);
    return NextResponse.json(
      { error: 'The AI Buddy is taking a nap. Please try again later!' },
      { status: 500 }
    );
  }
}
