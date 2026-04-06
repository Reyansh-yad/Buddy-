'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff, RotateCcw, GraduationCap, Heart, Loader2, Bot, User } from 'lucide-react';

const ROLE_CONFIG = {
  teacher: {
    name: 'Teacher Buddy',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
    bg: 'bg-blue-600/20 border-blue-500/30',
    textColor: 'text-blue-400',
    description: 'Structured, clear explanations with examples',
  },
  friend: {
    name: 'Friend Buddy',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    bg: 'bg-pink-600/20 border-pink-500/30',
    textColor: 'text-pink-400',
    description: 'Casual, fun conversations that make learning enjoyable',
  },
};

const SUGGESTED_TOPICS = [
  'Explain quantum physics simply',
  'How does the internet work?',
  'What is machine learning?',
  'Explain black holes visually',
  'How do neurons work?',
  'What is blockchain?',
];

function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 mb-4">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
        <Bot className="w-4 h-4 text-white" />
      </div>
      <div className="chat-bubble-ai px-4 py-3 flex items-center gap-1">
        <span className="typing-dot w-2 h-2 bg-purple-400 rounded-full inline-block" />
        <span className="typing-dot w-2 h-2 bg-purple-400 rounded-full inline-block" />
        <span className="typing-dot w-2 h-2 bg-purple-400 rounded-full inline-block" />
      </div>
    </div>
  );
}

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-3 mb-4 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser
            ? 'bg-gradient-to-br from-blue-500 to-blue-700'
            : 'bg-gradient-to-br from-purple-500 to-blue-500'
        }`}
      >
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
      </div>
      <div
        className={`max-w-[80%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser ? 'chat-bubble-user text-white' : 'chat-bubble-ai text-gray-200'
        }`}
      >
        {msg.content}
      </div>
    </div>
  );
}

export default function ChatPage() {
  const [role, setRole] = useState('teacher');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Welcome message
    setMessages([
      {
        role: 'assistant',
        content: `Hey there! 👋 I'm Buddy, your AI learning companion in ${ROLE_CONFIG[role].name} mode.\n\nAsk me anything — I'll explain it clearly with examples and analogies. What would you like to learn today?`,
      },
    ]);
  }, [role]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.filter((m) => m.role !== 'system'),
          role,
        }),
      });
      const data = await res.json();
      setMessages([...updatedMessages, { role: 'assistant', content: data.reply || data.error }]);
    } catch {
      setMessages([
        ...updatedMessages,
        { role: 'assistant', content: '❌ Something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input is not supported in this browser. Try Chrome!');
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setListening(false);
    };

    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);

    recognition.start();
    setListening(true);
  };

  const clearChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: `Chat cleared! 🔄 I'm still here as your ${ROLE_CONFIG[role].name}. What would you like to explore?`,
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-16 flex flex-col">
      <div className="max-w-4xl mx-auto w-full px-4 flex flex-col flex-1">
        {/* Header */}
        <div className="py-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold gradient-text">AI Chat Buddy</h1>
            <p className="text-gray-500 text-sm mt-1">Ask anything — get clear, simple explanations</p>
          </div>
          <button
            onClick={clearChat}
            className="flex items-center gap-2 px-3 py-2 glass rounded-lg text-gray-400 hover:text-white text-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Clear
          </button>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {Object.entries(ROLE_CONFIG).map(([key, cfg]) => {
            const Icon = cfg.icon;
            return (
              <button
                key={key}
                onClick={() => setRole(key)}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
                  role === key
                    ? `${cfg.bg} border ${cfg.textColor}`
                    : 'glass border-white/5 text-gray-500 hover:text-gray-300'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${cfg.color} flex items-center justify-center`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-sm">{cfg.name}</div>
                  <div className="text-xs text-gray-500 hidden sm:block">{cfg.description}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Messages */}
        <div className="flex-1 glass rounded-2xl p-4 sm:p-6 mb-4 overflow-y-auto min-h-[400px] max-h-[500px]">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} />
          ))}
          {loading && <TypingIndicator />}
          <div ref={bottomRef} />
        </div>

        {/* Suggested topics */}
        {messages.length <= 1 && (
          <div className="mb-4">
            <p className="text-xs text-gray-600 mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_TOPICS.map((topic) => (
                <button
                  key={topic}
                  onClick={() => sendMessage(topic)}
                  className="text-xs px-3 py-1.5 glass rounded-full text-gray-400 hover:text-blue-400 hover:border-blue-500/30 border border-white/5 transition-colors"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="pb-6">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Ask anything… What is gravity? How does WiFi work?"
                className="w-full glass rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-blue-500/50 border border-white/5 text-sm pr-12"
              />
              <button
                onClick={toggleVoice}
                className={`absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-colors ${
                  listening ? 'text-red-400 bg-red-400/10' : 'text-gray-500 hover:text-white'
                }`}
                title="Voice input"
              >
                {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            </div>
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="px-5 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-all"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
