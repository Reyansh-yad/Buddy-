import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { topic, format = 'simple' } = await request.json();

    if (!topic || typeof topic !== 'string') {
      return NextResponse.json({ error: 'Invalid topic' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          explanation:
            '⚠️ OpenAI API key not configured. Add `OPENAI_API_KEY` to `.env.local` to get real AI explanations.\n\n**Demo explanation**: This topic would be broken down into simple concepts, with real-world analogies and visual descriptions to help you understand it deeply and memorably.',
        },
        { status: 200 },
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const formatInstructions = {
      simple: 'Explain this in the simplest possible terms, as if explaining to a curious 10-year-old.',
      detailed: 'Provide a thorough explanation with depth, examples, and technical details.',
      visual: 'Explain this using visual descriptions, analogies, and spatial relationships. Describe what it would look like if you could see it.',
      bullet: 'Explain this as a structured list: Key Concept, Why It Matters, How It Works (3-5 bullet points each), and a Fun Fact.',
    };

    const instruction = formatInstructions[format] || formatInstructions.simple;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are Buddy, an expert at making complex topics easy to understand. ${instruction} Always end with a memorable takeaway or analogy.`,
        },
        {
          role: 'user',
          content: `Explain this topic: "${topic}"`,
        },
      ],
      max_tokens: 800,
      temperature: 0.6,
    });

    const explanation = completion.choices[0].message.content;
    return NextResponse.json({ explanation });
  } catch (error) {
    console.error('Explain API error:', error);

    return NextResponse.json({ error: 'Failed to generate explanation' }, { status: 500 });
  }
}
