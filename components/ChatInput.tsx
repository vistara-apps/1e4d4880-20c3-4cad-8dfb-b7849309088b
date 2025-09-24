'use client';

import { useState } from 'react';
import { Send, Lock } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  encrypted?: boolean;
}

export function ChatInput({ 
  onSendMessage, 
  placeholder = 'Type a message...', 
  disabled = false,
  encrypted = true 
}: ChatInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-lg p-3 shadow-card">
      <div className="flex items-center space-x-3">
        {encrypted && (
          <div className="flex items-center space-x-1 text-accent">
            <Lock className="w-4 h-4" />
            <span className="text-xs font-medium">E2E</span>
          </div>
        )}
        
        <div className="flex-1 relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className="w-full bg-bg/50 text-textPrimary placeholder-textSecondary rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
          />
        </div>
        
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="bg-primary text-white p-2 rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
