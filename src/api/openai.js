const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export const generateMarkdownSuggestion = async (markdownContent) => {
  if (!OPENAI_API_KEY) {
    throw new Error('OpenAI API key not found. Please set VITE_OPENAI_API_KEY in your .env file.');
  }

  // Get the last 20 lines of markdown content
  const lines = markdownContent.split('\n');
  const last20Lines = lines.slice(-20).join('\n');
  
  const prompt = `You are a helpful assistant that generates markdown content. Based on the following markdown context, suggest a natural continuation or improvement. Keep it concise and relevant to the existing content. Do not repeat what's already there, but build upon it naturally.

Context:
${last20Lines}

Generate a markdown continuation that flows naturally from the above content:`;

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that generates markdown content. Always respond with clean, well-formatted markdown that flows naturally from the given context.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenAI API error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || '';
  } catch (error) {
    console.error('Error generating markdown suggestion:', error);
    throw error;
  }
};
