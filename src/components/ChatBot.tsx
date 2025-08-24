import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateFormSchema, ConversationContext } from '../services/aiService';
import { RJSFSchema, UiSchema } from '@rjsf/utils';
import './ChatBot.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatBotProps {
  onSchemaGenerated: (schema: RJSFSchema, uiSchema: UiSchema) => void;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  currentSchema: RJSFSchema;
  currentUiSchema: UiSchema;
}

export function ChatBot({ onSchemaGenerated, apiKey, onApiKeyChange, currentSchema, currentUiSchema }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI form builder assistant. Describe the form you want to create, and I'll generate the JSON Schema for you. For example:\n\n- 'Create a contact form with name, email, and message fields'\n- 'Build a survey with rating scales and multiple choice questions'\n- 'Make a registration form with validation'",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showApiKeyInput, setShowApiKeyInput] = useState(!apiKey);
  const [tempApiKey, setTempApiKey] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSaveApiKey = () => {
    if (tempApiKey.trim()) {
      onApiKeyChange(tempApiKey.trim());
      setShowApiKeyInput(false);
      setTempApiKey('');
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;

    if (!apiKey) {
      setShowApiKeyInput(true);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Build conversation context
      const context: ConversationContext = {
        messages: messages.slice(1).map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        currentSchema: currentSchema,
        currentUiSchema: currentUiSchema
      };

      const result = await generateFormSchema(input, apiKey, context);
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result.explanation,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      if (result.schema) {
        onSchemaGenerated(result.schema, result.uiSchema || {});
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Error: ${error instanceof Error ? error.message : 'Failed to generate schema'}. Please check your API key and try again.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const examplePrompts = [
    "Create a job application form",
    "Build a product feedback survey",
    "Make an event registration form",
    "Design a customer support ticket form"
  ];

  const handleExampleClick = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="chatbot">
      <div className="chat-header">
        <h3>AI Form Builder Assistant</h3>
        <button 
          onClick={() => setShowApiKeyInput(!showApiKeyInput)}
          className="api-key-toggle"
          title={apiKey ? "Change API Key" : "Set API Key"}
        >
          {apiKey ? '🔑' : '⚙️'}
        </button>
      </div>

      {showApiKeyInput && (
        <div className="api-key-input-container">
          <input
            type="password"
            placeholder="Enter your OpenAI API key"
            value={tempApiKey}
            onChange={(e) => setTempApiKey(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSaveApiKey()}
            className="api-key-input"
          />
          <button onClick={handleSaveApiKey} className="api-key-save">
            Save
          </button>
        </div>
      )}

      <div className="chat-messages">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`chat-message ${message.role}`}
          >
            <div className="message-content">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="chat-message assistant">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="example-prompts">
          <p>Try these examples:</p>
          <div className="prompt-chips">
            {examplePrompts.map((prompt, index) => (
              <button
                key={index}
                className="prompt-chip"
                onClick={() => handleExampleClick(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="chat-input-container">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={apiKey ? "Describe the form you want to create..." : "Please set your OpenAI API key first"}
          className="chat-input"
          disabled={!apiKey || isLoading}
          rows={2}
        />
        <button
          onClick={handleSendMessage}
          disabled={!input.trim() || isLoading || !apiKey}
          className="send-button"
        >
          {isLoading ? '...' : '→'}
        </button>
      </div>
    </div>
  );
}