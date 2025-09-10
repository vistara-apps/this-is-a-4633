import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: 'your-openai-api-key-here', // Replace with your actual API key
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateSummary(content: string, type: 'url' | 'text') {
  try {
    // For demo purposes, we'll use mock data since we don't have a real API key
    // In production, you would uncomment the real API call below
    
    /*
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert at creating concise, educational summaries. Create a clear title and comprehensive summary that captures the key points and main ideas."
        },
        {
          role: "user",
          content: `Please create a summary of the following ${type === 'url' ? 'webpage content' : 'text'}:\n\n${content}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    const result = response.choices[0].message.content;
    */

    // Mock response for demo
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API delay
    
    const mockSummary = `This content discusses ${content.slice(0, 50)}... The main points include key concepts and important information that would be valuable for learning. The summary covers essential details while making the content more digestible for study purposes.

Key Topics:
• Main concept 1
• Important detail 2  
• Critical insight 3
• Practical application 4

This summary provides a foundation for understanding the material and can serve as a study guide for further learning.`;

    return {
      title: type === 'url' ? 'Web Content Summary' : 'Text Summary',
      content: mockSummary
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate summary');
  }
}

export async function generateQuiz(summaryContent: string) {
  try {
    // For demo purposes, we'll use mock data
    // In production, you would use the real API call
    
    /*
    const response = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are an expert quiz creator. Generate 5 educational quiz questions based on the provided summary. Mix multiple choice and short answer questions. Return the response as a JSON array of question objects with id, question, type, options (for multiple choice), and correctAnswer fields."
        },
        {
          role: "user",
          content: `Create a quiz based on this summary:\n\n${summaryContent}`
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    });

    return JSON.parse(response.choices[0].message.content);
    */

    // Mock response for demo
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
    
    return [
      {
        id: '1',
        question: 'What is the main topic discussed in the summary?',
        type: 'multiple_choice',
        options: [
          'Educational concepts and learning strategies',
          'Technology and innovation',
          'Historical events',
          'Scientific discoveries'
        ],
        correctAnswer: 'Educational concepts and learning strategies'
      },
      {
        id: '2',
        question: 'Which key concept is emphasized as most important?',
        type: 'short_answer',
        correctAnswer: 'Main concept 1'
      },
      {
        id: '3',
        question: 'How many key topics are mentioned in the summary?',
        type: 'multiple_choice',
        options: ['2', '3', '4', '5'],
        correctAnswer: '4'
      },
      {
        id: '4',
        question: 'What is the purpose of this summary according to the content?',
        type: 'short_answer',
        correctAnswer: 'To provide a foundation for understanding and serve as a study guide'
      },
      {
        id: '5',
        question: 'Which aspect makes this content valuable for learning?',
        type: 'multiple_choice',
        options: [
          'It provides detailed technical specifications',
          'It makes content more digestible for study purposes',
          'It includes historical context',
          'It focuses on entertainment value'
        ],
        correctAnswer: 'It makes content more digestible for study purposes'
      }
    ];
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error('Failed to generate quiz');
  }
}