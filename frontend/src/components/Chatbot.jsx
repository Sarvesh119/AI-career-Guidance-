import React, { useState, useRef, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../contexts/AuthContext';
import { askChatbot } from '../services/api';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I’m AIVA 😊 — your AI career assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const { user } = useContext(AuthContext);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input;
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const payload = { message: text, profile: JSON.parse(localStorage.getItem('ai_profile') || 'null') };
      const res = await askChatbot(payload.message);
      setMessages(prev => [...prev, { sender: 'bot', text: res.reply || 'No reply' }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { sender: 'bot', text: '⚠️ Gemini service is unavailable right now. Please try again later.' }]);
    } finally { setLoading(false); }
  };

  return (
    <motion.div className="fixed bottom-5 right-5 bg-white dark:bg-gray-900 shadow-lg rounded-2xl w-80 p-4 border border-gray-300 dark:border-gray-700 z-50" initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }}>
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold text-lg text-blue-600 dark:text-blue-400">AIVA Chatbot 🤖</h3>
      </div>

      <div className="h-64 overflow-y-auto border rounded-lg p-2 mb-3 bg-gray-50 dark:bg-gray-800">
        {messages.map((msg, i) => (
          <div key={i} className={`my-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block px-3 py-2 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-700 dark:text-gray-200 text-black'}`}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <div className="text-gray-500 dark:text-gray-400 text-sm italic">Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      <div className="flex gap-2">
        <input type="text" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} placeholder="Ask me anything..." className="flex-1 border rounded-lg px-2 py-1 text-sm dark:bg-gray-800 dark:text-white" />
        <button onClick={handleSend} disabled={loading} className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 disabled:opacity-50">{loading ? '...' : 'Send'}</button>
      </div>
    </motion.div>
  );
};

export default Chatbot;
