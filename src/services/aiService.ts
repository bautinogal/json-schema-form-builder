import OpenAI from 'openai';
import { RJSFSchema, UiSchema } from '@rjsf/utils';

const SYSTEM_PROMPT = `You are an expert at creating JSON Schema forms. When a user describes a form they need, you will:
1. Generate a valid JSON Schema (draft-07) that defines the form structure
2. Generate a UI Schema for react-jsonschema-form to customize the appearance
3. Provide a brief explanation of what you created

Important rules:
- Always use proper JSON Schema validation keywords (required, minLength, pattern, etc.)
- Include helpful titles and descriptions for fields
- Use appropriate input types (string, number, boolean, array, object)
- For the UI Schema, use widgets like "textarea", "password", "radio", "checkboxes", "updown", etc.
- Include proper validation patterns for emails, phones, URLs, etc.
- Make forms user-friendly with good field ordering and grouping
- When the user asks to modify or iterate on a form, build upon the current schema they're working with

Return your response in this exact JSON format:
{
  "schema": { /* JSON Schema object */ },
  "uiSchema": { /* UI Schema object */ },
  "explanation": "Brief explanation of the form created or changes made"
}`;

export interface ConversationContext {
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
  currentSchema?: RJSFSchema;
  currentUiSchema?: UiSchema;
}

export async function generateFormSchema(
  prompt: string,
  apiKey: string,
  context?: ConversationContext
): Promise<{
  schema: RJSFSchema;
  uiSchema?: UiSchema;
  explanation: string;
}> {
  try {
    const openai = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true
    });

    // Build conversation history
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: 'system', content: SYSTEM_PROMPT }
    ];

    // Add context about current schema if it exists
    if (context?.currentSchema) {
      messages.push({
        role: 'system',
        content: `The user is currently working with this form schema:\n${JSON.stringify(context.currentSchema, null, 2)}\n\nUI Schema:\n${JSON.stringify(context.currentUiSchema || {}, null, 2)}\n\nConsider this context when responding to their request.`
      });
    }

    // Add conversation history (limit to last 10 messages to avoid token limits)
    if (context?.messages) {
      const recentMessages = context.messages.slice(-10);
      recentMessages.forEach(msg => {
        messages.push({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        });
      });
    }

    // Add current prompt
    messages.push({ role: 'user', content: prompt });

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: messages,
      temperature: 0.7,
      response_format: { type: 'json_object' }
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('No response from AI');
    }

    const result = JSON.parse(content);
    
    // Validate the response structure
    if (!result.schema || typeof result.schema !== 'object') {
      throw new Error('Invalid schema format received');
    }

    return {
      schema: result.schema,
      uiSchema: result.uiSchema || {},
      explanation: result.explanation || 'Form generated successfully!'
    };
  } catch (error) {
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        throw new Error('Invalid API key. Please check your OpenAI API key.');
      } else if (error.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      } else if (error.status === 500) {
        throw new Error('OpenAI service error. Please try again.');
      }
    }
    
    throw error;
  }
}

// Example prompts for users
export const examplePrompts = [
  {
    title: "Contact Form",
    prompt: "Create a contact form with name, email, phone (optional), subject dropdown, and message textarea"
  },
  {
    title: "Job Application",
    prompt: "Build a job application form with personal info, resume upload, experience section, and availability"
  },
  {
    title: "Event Registration",
    prompt: "Design an event registration form with attendee details, dietary preferences, workshop selections, and payment info"
  },
  {
    title: "Survey Form",
    prompt: "Create a customer satisfaction survey with rating scales, multiple choice questions, and open feedback"
  },
  {
    title: "User Profile",
    prompt: "Make a user profile form with avatar upload, bio, social links, preferences, and notification settings"
  }
];