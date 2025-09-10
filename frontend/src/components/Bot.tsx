// Bot Component - Starter Code
// This is a basic React functional component for chatbot functionality

'use client';

import React, { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
}

const Bot = () => {
  const [message, setMessage] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: message,
      isUser: true,
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage('');

    // Bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: 'pegel',
        isUser: false,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div>
      <h2 className='text-2xl font-bold text-white mb-4'>AI Assistant</h2>

      {/* Chat messages area */}
      <div className='mb-4 h-64 bg-white/10 rounded-lg p-4 overflow-y-auto scrollbar-thin scrollbar-track-white/10 scrollbar-thumb-white/30'>
        {messages.length === 0 ? (
          <div className='text-white/80'>
            <p>Welcome! I'm your AI calendar assistant.</p>
            <p className='text-sm mt-2'>Start chatting to get help with your schedule.</p>
          </div>
        ) : (
          <div className='space-y-3'>
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.isUser
                      ? 'bg-blue-500/80 text-white ml-auto'
                      : 'bg-white/20 text-white/90 mr-auto'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className='flex gap-2'>
        <input
          type='text'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder='Type your message...'
          className='flex-1 px-3 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:border-white/50'
        />
        <button
          onClick={handleSend}
          className='px-4 py-2 bg-blue-500/80 text-white rounded-lg hover:bg-blue-500 transition-colors'
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Bot;
