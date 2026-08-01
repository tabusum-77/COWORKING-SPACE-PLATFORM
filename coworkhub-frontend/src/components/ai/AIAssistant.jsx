import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Welcome to Alpha SpaceX! 🚀 I am your personal AI Assistant. How can I help you elevate your workspace experience today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Scroll to bottom whenever messages list updates
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  // Don't render chatbot if user is not authenticated
  if (!isAuthenticated) return null;

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await api.post('/ai/chat', { message: text });
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: response.data.data.reply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
      const botErrorMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: 'Apologies, I encountered an issue connecting to the AI core. Please try again shortly or contact support!',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botErrorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'book':
        navigate('/workspaces');
        setIsOpen(false);
        break;
      case 'bookings':
        navigate('/dashboard/bookings');
        setIsOpen(false);
        break;
      case 'payment':
        handleSendMessage("Help with payment methods and charges");
        break;
      case 'admin':
        navigate('/contact');
        setIsOpen(false);
        break;
      case 'recommend':
        handleSendMessage("Suggest available workspaces");
        break;
      default:
        break;
    }
  };

  const quickActions = [
    { label: '🏢 Book Workspace', key: 'book' },
    { label: '📅 View My Bookings', key: 'bookings' },
    { label: '💳 Payment Help', key: 'payment' },
    { label: '✉ Contact Admin', key: 'admin' },
    { label: '⭐ Recommend Space', key: 'recommend' }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans">
      {/* Chat window */}
      {isOpen ? (
        <div className="w-96 h-[500px] bg-white dark:bg-gray-950 rounded-3xl shadow-2xl border border-gray-100 dark:border-gray-900 flex flex-col overflow-hidden transition-all duration-300 transform scale-100 origin-bottom-right">
          
          {/* Chat Header */}
          <div className="bg-primary-600 p-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md relative">
                <Bot size={22} className="text-white" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-primary-600 rounded-full animate-pulse" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm tracking-tight flex items-center gap-1.5">
                  SpaceX AI Core
                  <Sparkles size={12} className="text-primary-200 fill-primary-200" />
                </h4>
                <p className="text-[10px] text-primary-200 font-semibold uppercase tracking-wider">Enterprise Concierge</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages log */}
          <div className="flex-grow p-4 overflow-y-auto bg-gray-50/50 dark:bg-gray-950/20 flex flex-col gap-3.5">
            {messages.map(msg => (
              <div key={msg.id} className={`flex items-start gap-2.5 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'}`}>
                  {msg.sender === 'user' ? <User size={15} /> : <Bot size={15} />}
                </div>
                <div className="flex flex-col gap-1">
                  <div className={`p-3 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${msg.sender === 'user' ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-gray-900 rounded-tl-none'}`}>
                    {/* Preserve line breaks and render bold markers simply */}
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

            {/* Typing Loader */}
            {loading && (
              <div className="flex items-start gap-2.5 max-w-[85%] self-start">
                <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 flex items-center justify-center">
                  <Bot size={15} />
                </div>
                <div className="bg-white dark:bg-gray-900 p-3.5 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-900 shadow-sm flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-gray-450 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions Pane */}
          <div className="px-4 py-2 border-t border-gray-50 dark:border-gray-900 flex items-center gap-1.5 overflow-x-auto bg-white dark:bg-gray-950 scrollbar-thin">
            {quickActions.map(act => (
              <button
                key={act.key}
                onClick={() => handleQuickAction(act.key)}
                className="shrink-0 px-3 py-1.5 rounded-xl border border-gray-150 dark:border-gray-800 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 text-[10px] font-extrabold text-gray-600 dark:text-gray-400 transition-colors"
              >
                {act.label}
              </button>
            ))}
          </div>

          {/* Form Input */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-gray-950 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-grow px-4 py-2.5 text-xs bg-gray-50 dark:bg-gray-900 border-none rounded-xl focus:outline-none focus:ring-1 focus:ring-primary-500 text-gray-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white rounded-xl transition-colors shrink-0"
            >
              <Send size={15} />
            </button>
          </form>

        </div>
      ) : (
        /* Floating Trigger Icon */
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-primary-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-108 active:scale-95 transition-all duration-300 group hover:bg-primary-700"
        >
          <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />
          {/* Subtle notifications dot */}
          <span className="absolute top-0.5 right-0.5 w-3 h-3 bg-red-500 border-2 border-white rounded-full" />
        </button>
      )}
    </div>
  );
}
