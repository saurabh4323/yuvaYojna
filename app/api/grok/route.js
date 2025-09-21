// app/api/grok/route.js (for App Router)
// OR pages/api/grok.js (for Pages Router)

const GROQ_API_KEY = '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';
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

export async function POST(request) {
  try {
    const { message, messages = [] } = await request.json();

    if (!message) {
      return Response.json({ error: 'Message is required' }, { status: 400 });
    }

    // Build conversation history
    const conversationMessages = [
      {
        role: 'system',
        content: 'You are Grok, a helpful AI assistant created by xAI. Be helpful, informative, and engaging.'
      },
      ...messages,
      {
        role: 'user',
        content: message
      }
    ];

    // Call Groq API with CURRENT working model
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // ✅ CURRENT WORKING MODEL (Dec 2024)
        // Alternative models: 'llama-3.1-8b-instant', 'gemma2-9b-it'
        messages: conversationMessages,
        max_tokens: 1000,
        temperature: 0.7,
        stream: false
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API Error:', errorData);
      return Response.json(
        { error: 'Failed to get response from Grok' }, 
        { status: response.status }
      );
    }

    const data = await response.json();
    
    return Response.json({
      message: data.choices[0].message.content,
      usage: data.usage
    });

  } catch (error) {
    console.error('API Route Error:', error);
    return Response.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}

// For Pages Router (pages/api/grok.js), use this instead:
/*
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { message, messages = [] } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const conversationMessages = [
      {
        role: 'system',
        content: 'You are Grok, a helpful AI assistant created by xAI. Be helpful, informative, and engaging.'
      },
      ...messages,
      {
        role: 'user',
        content: message
      }
    ];

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // ✅ CURRENT WORKING MODEL
        messages: conversationMessages,
        max_tokens: 1000,
        temperature: 0.7,
        stream: false
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Groq API Error:', errorData);
      return res.status(response.status).json({ error: 'Failed to get response from Grok' });
    }

    const data = await response.json();
    
    return res.json({
      message: data.choices[0].message.content,
      usage: data.usage
    });

  } catch (error) {
    console.error('API Route Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
*/