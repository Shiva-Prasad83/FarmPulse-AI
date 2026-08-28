import { useState, useRef, useEffect } from 'react';
import { aiAPI } from '../services/api.js';
import { Send, Loader2, Bot, User, Sparkles } from 'lucide-react';

const SUGGESTIONS = [
  'Why should I wait?',
  'What if I have no storage?',
  'Which market gives the highest profit?',
  'Should I sell tomatoes tomorrow?',
  'Explain this recommendation simply.',
];

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'bg-primary-600' : 'bg-gray-100'}`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-gray-600" />}
      </div>
      <div className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
        isUser ? 'bg-primary-600 text-white rounded-tr-sm' : 'bg-gray-100 text-gray-800 rounded-tl-sm'
      }`}>
        {msg.content}
      </div>
    </div>
  );
}

export default function AIAssistant({ context }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: context?.action
        ? `Hi! I'm FarmPulse AI. I see your recommendation is to **${context.action}**${context.waitDays ? ` for ${context.waitDays} days` : ''}. Ask me anything about this recommendation or your crop.`
        : "Hi! I'm FarmPulse AI. Analyze a crop first and I'll answer questions about your recommendation.",
    },
  ]);
  const [input, setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Reset greeting when context changes
  useEffect(() => {
    if (context?.action) {
      setMessages([{
        role: 'assistant',
        content: `I've analyzed your ${context.crop} (${context.quantity} kg from ${context.location}). The recommendation is to **${context.action}**${context.waitDays ? ` for ${context.waitDays} days` : ''}. What would you like to know?`,
      }]);
    }
  }, [context?.action]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    setMessages((prev) => [...prev, { role: 'user', content: msg }]);
    setLoading(true);

    try {
      const res = await aiAPI.chat(msg, context || {});
      setMessages((prev) => [...prev, { role: 'assistant', content: res.data.reply }]);
    } catch {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: 'Sorry, I could not reach the AI right now. Please try again shortly.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card flex flex-col h-[560px]">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-primary-600" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Ask FarmPulse AI</h3>
          <p className="text-xs text-gray-500">Powered by LLM — answers use demo market data</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse-slow" />
          <span className="text-xs text-gray-500">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
        {messages.map((m, i) => <Message key={i} msg={m} />)}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <Bot className="w-4 h-4 text-gray-600" />
            </div>
            <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-4 py-3">
              <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => send(s)}
              className="text-xs bg-gray-100 hover:bg-primary-50 hover:text-primary-700 text-gray-600 px-3 py-1.5 rounded-full transition-colors border border-gray-200 hover:border-primary-200"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={(e) => { e.preventDefault(); send(); }}
        className="flex gap-2"
      >
        <input
          className="input flex-1 py-2.5"
          placeholder="Ask about your recommendation…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="btn-primary px-4 py-2.5 flex-shrink-0 disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
