import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: 'ANTHROPIC_API_KEY not configured. Add it to your .env.local file.' },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { offense_type, time_served, context_statement, user_data } = body;

    if (!offense_type || !time_served || !context_statement) {
      return NextResponse.json(
        { error: 'Missing required fields: offense_type, time_served, context_statement' },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system:
        'You are a reentry advocate and skilled writer. Write a first-person letter that gives this person\'s record a human narrative. Be honest about the offense. Emphasize verified growth. Do not use corporate language. Sound like someone who actually knows them. Keep it under 400 words. No headers, no bullet points — just a letter.',
      messages: [
        {
          role: 'user',
          content: `Write a reentry narrative letter for this person. Use first person (they will use this letter themselves).

Name: ${user_data.name}
Offense: ${offense_type}
Time served: ${time_served}
FM Score: ${user_data.fmScore}/100 (verified progress score from their reentry program)
Sobriety: ${user_data.sobrietyDays} consecutive days
Employment status: ${user_data.employmentStatus}
Coach: ${user_data.coachName} (verified the data above)

In their own words: "${context_statement}"

Write this as a personal letter they can give to employers or housing providers. First person, honest, human. Do not start with "Dear" — start with who they are and where they are now.`,
        },
      ],
    });

    const letter_body =
      message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({
      letter_body,
      generated_at: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Narrative generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate narrative. Check your API key and try again.' },
      { status: 500 }
    );
  }
}
