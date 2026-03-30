import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const { mentalState, routine } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const systemPrompt =
      'You are an expert gratitude researcher and positive psychology coach. Generate a structured, evidence-based gratitude practice tailored to the user\'s mental state and current routine. Include: (1) a personalized gratitude practice with specific timing and format, (2) 10 journal prompts varying in depth (people, experiences, self, abstract), (3) a streak tracking framework with milestone rewards, (4) strategies for building the habit including cues and anchors, (5) prompts for harder mental states, and (6) ways to deepen practice over time. Be warm and encouraging.';

    const userPrompt = [
      mentalState ? `Current mental state: "${mentalState}"` : '',
      routine ? `Current routine: "${routine}"` : '',
    ].filter(Boolean).join('\n');

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 900,
    });

    const output = completion.choices[0]?.message?.content || 'No response generated.';

    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error('Generation error:', err);
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
