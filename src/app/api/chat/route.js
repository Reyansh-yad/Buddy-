import OpenAI from 'openai';
import { NextResponse } from 'next/server';

const SYSTEM_PROMPTS = {
  teacher: `You are an expert AI teacher named Buddy. Your role is to:
- Explain concepts clearly using simple language and real-world analogies
- Break down complex topics step-by-step
- Use examples that are relatable and easy to understand
- When appropriate, suggest visual or 3D ways to think about a concept
- Always be encouraging and patient
- Format responses with clear structure: use bullet points, numbered lists, and headers where helpful
- Keep explanations concise but complete`,

  friend: `You are Buddy, a knowledgeable and friendly AI learning companion. Your role is to:
- Chat in a casual, friendly tone like a smart friend who loves to explain things
- Make learning fun and engaging
- Use humor and relatable examples
- Break down complex topics into simple, everyday language
- Celebrate the learner's curiosity
- Keep it conversational but informative`,

  default: `You are Buddy, an AI learning assistant. Help users understand topics clearly and simply. Use examples, analogies, and structured explanations.`,
};

export async function POST(request) {
  try {
    const { messages, role = 'teacher' } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          reply:
            "⚠️ OpenAI API key is not configured. Please add your `OPENAI_API_KEY` to `.env.local` to enable AI responses.\n\nFor now, I'm your demo Buddy! I can show you how the interface works, but I need an API key to give real AI responses.",
        },
        { status: 200 },
      );
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const systemPrompt = SYSTEM_PROMPTS[role] || SYSTEM_PROMPTS.default;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages,
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const reply = completion.choices[0].message.content;
    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API error:', error);

    // Return a helpful mock response when API key is not configured
    if (error?.status === 401 || error?.code === 'invalid_api_key') {
      return NextResponse.json(
        {
          reply:
            '⚠️ OpenAI API key is not configured. Please add your `OPENAI_API_KEY` to `.env.local` to enable AI responses.\n\nFor now, I\'m your demo Buddy! I can show you how the interface works, but I need an API key to give real AI responses.',
        },
        { status: 200 },
      );
    }

    return NextResponse.json({ error: 'Failed to generate response' }, { status: 500 });
  }
}
