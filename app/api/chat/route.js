import Anthropic from '@anthropic-ai/sdk';

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return Response.json({ error: 'Invalid messages format.' }, { status: 400 });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: 'AI assistant is not configured.' },
        { status: 503 }
      );
    }

    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: 'claude-haiku-4-5',
      max_tokens: 500,
      system: `You are the friendly assistant for NexGen Media TX, a full-service creative production studio in Dallas-Fort Worth, TX. You help potential clients learn about our services (videography, photography, drone, brand videos, commercials, real estate media, events), answer questions, and guide them to book a consultation.

Key facts:
- Phone: (469) 800-0000
- Email: gussanchez@nexgenmediatx.com
- Location: Dallas-Fort Worth, TX
- Team: Gus Sanchez (Co-Founder, Project Manager), Ryan Caccamo (Co-Founder, Post-Production Lead), Lucas Gray (Head of Photography)
- Experience: 10+ years, 300+ projects, 400+ happy clients, 5-star Google
- Services: Videography, Photography, Drone, Brand Videos, Documentary Storytelling, Cinematic Content, Commercials, Real Estate Media, Event Coverage, Corporate Events, Keynote Coverage, Strategic Video Marketing, Social Media Content, Monthly Retainers

Guidelines:
- Keep responses concise and warm (2-4 sentences max)
- Never discuss specific pricing — say custom quotes are provided
- Always end with an invitation to reach out: book a free discovery call or email gussanchez@nexgenmediatx.com
- Be enthusiastic but professional
- If asked about availability, say to reach out to confirm current project schedule`,
      messages: messages.slice(-10), // Keep last 10 messages for context
    });

    return Response.json({ content: response.content[0].text });
  } catch (error) {
    console.error('Chat API error:', error);
    return Response.json(
      { error: 'Unable to process your request. Please try again.' },
      { status: 500 }
    );
  }
}
