import OpenAI from 'openai';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { content, action = 'enhance' } = await request.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Invalid content' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          result:
            '⚠️ OpenAI API key not configured. Add `OPENAI_API_KEY` to `.env.local` to enhance notes with AI.\n\n**Demo**: Your notes would be enhanced with better structure, clearer language, and helpful additions.',
        },
        { status: 200 },
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const actions = {
      enhance: `Take these notes and enhance them: add structure, fill gaps, improve clarity, and make them more complete and useful for studying. Keep the original ideas but make them better.`,
      simplify: `Simplify these notes so anyone can understand them. Use plain language, remove jargon, and add helpful analogies.`,
      summarize: `Create a concise summary of these notes. Extract the key points and present them in a clear, organized format with bullet points.`,
      questions: `Generate 5 study questions based on these notes to help test understanding of the material.`,
    };

    const instruction = actions[action] || actions.enhance;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are Buddy, an expert study assistant. ${instruction}`,
        },
        {
          role: 'user',
          content: `Notes:\n\n${content}`,
        },
      ],
      max_tokens: 1000,
      temperature: 0.5,
    });

    const result = completion.choices[0].message.content;
    return NextResponse.json({ result });
  } catch (error) {
    console.error('Notes API error:', error);

    return NextResponse.json({ error: 'Failed to process notes' }, { status: 500 });
  }
}
