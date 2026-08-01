import React, { useState } from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { Bot, Sparkles, Send, User } from 'lucide-react';
import api from '../../services/api';

export default function AIAssistantViewPage() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! I am your SpaceX AI Assistant. Ask me to find workspaces, calculate prices, explain booking steps, or check your reservation details!',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/ai/chat', { message: currentInput });
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.data.data.reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const botError = {
        id: Date.now() + 1,
        sender: 'bot',
        text: 'Sorry, I lost connection to the server. Please try again.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botError]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 h-[calc(100vh-140px)]">
        <div>
          <h1 className="text-3xl font-black text-gray-950 dark:text-white tracking-tight flex items-center gap-2.5">
            <Bot className="text-primary-500" size={28} />
            AI Assistant
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Ask any questions about pricing, workspace comparisons, or payment guides.
          </p>
        </div>

        {/* Chat box container */}
        <div className="flex-grow bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl shadow-lg flex flex-col overflow-hidden min-h-[350px]">
          {/* Header */}
          <div className="bg-gray-50 dark:bg-gray-800/40 p-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-sm">SpaceX Assistant</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Online & Active</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-grow p-6 overflow-y-auto flex flex-col gap-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex items-start gap-3 max-w-[70%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                  {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className="flex flex-col gap-1">
                  <div className={`p-4 rounded-2xl text-xs font-semibold leading-relaxed shadow-sm ${msg.sender === 'user' ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white dark:bg-gray-950 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-800 rounded-tl-none'}`}>
                    {msg.text.split('\n').map((line, i) => (
                      <p key={i} className={i > 0 ? "mt-1.5" : ""}>
                        {line.split('**').map((chunk, idx) => idx % 2 === 1 ? <strong key={idx} className="font-bold">{chunk}</strong> : chunk)}
                      </p>
                    ))}
                  </div>
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 px-1 font-bold">{msg.time}</span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start gap-3 max-w-[70%] self-start">
                <div className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center justify-center">
                  <Bot size={16} />
                </div>
                <div className="bg-white dark:bg-gray-950 p-4 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-800 shadow-sm flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Action form */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-4 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/10 flex items-center gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the AI assistant anything about Alpha SpaceX..."
              className="flex-grow px-4 py-3 text-xs bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-5 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold text-xs flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              Send
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
