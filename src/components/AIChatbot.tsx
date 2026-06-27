/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { ChatMessage } from '../types';
import Logo from './Logo';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'assistant',
      text: "Bonjour ! Je suis le conseiller virtuel du **CGFAOPAM**. Comment puis-je vous aider aujourd'hui ?\n\nJe peux vous renseigner sur nos programmes de résilience agricole (**FAO**), d'alimentation scolaire (**PAM**), de logistique d'urgence ou vous guider sur l'utilisation de notre Portail Officiel.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const chatHistory = [...messages, userMessage].slice(-10); // keep last 10 messages for context

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!response.ok) {
        throw new Error("Impossible de joindre le service d'IA.");
      }

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.text || "Désolé, je n'ai pas pu générer de réponse.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error("Error communicating with AI Chatbot:", err);
      setErrorMsg("Une erreur est survenue lors de la connexion avec le serveur IA.");
      
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "Oups, je rencontre une difficulté technique pour contacter mon serveur de réflexion. Veuillez vous assurer que le serveur fonctionne correctement ou réessayez dans un instant.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  const handleQuickReply = (text: string) => {
    handleSendMessage(text);
  };

  const quickSuggestions = [
    "C'est quoi le PRAS ?",
    "Comment obtenir des semences ?",
    "Qu'est-ce que le programme de cantines PAM ?",
    "Comment soumettre un dossier sur le portail ?"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="ai-chatbot-root">
      {/* Chat Window */}
      {isOpen && (
        <div 
          className="mb-4 w-[380px] max-w-[calc(100vw-2rem)] h-[550px] max-h-[calc(100vh-8rem)] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300"
          id="ai-chat-window"
        >
          {/* Chat Header */}
          <div className="bg-blue-850 text-white p-4 flex items-center justify-between border-b border-blue-700 bg-blue-900">
            <div className="flex items-center gap-2">
              <Logo size="sm" showText={false} />
              <div>
                <h3 className="font-bold text-sm font-sans flex items-center gap-1.5">
                  Assistant CGFAOPAM 
                  <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
                </h3>
                <p className="text-[10px] text-blue-200 font-mono">Expert FAO & PAM en ligne</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-blue-700/50 text-white/80 hover:text-white transition-colors"
              aria-label="Fermer le chat"
            >
              <X size="18" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 border border-blue-300">
                    <Sparkles size="14" className="text-blue-800" />
                  </div>
                )}
                
                <div className="flex flex-col">
                  <div 
                    className={`rounded-2xl p-3 text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                      msg.sender === 'user' 
                        ? 'bg-blue-700 text-white rounded-tr-none' 
                        : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-100 dark:border-slate-700'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className={`text-[9px] text-slate-400 font-mono mt-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 max-w-[85%] mr-auto">
                <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 border border-blue-300 animate-spin">
                  <RefreshCw size="12" className="text-blue-800" />
                </div>
                <div className="bg-white dark:bg-slate-800 text-slate-800 rounded-2xl rounded-tl-none p-3 border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex gap-1.5 items-center justify-center text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 p-2 rounded-lg border border-amber-200 dark:border-amber-900/50">
                <AlertCircle size="12" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested prompts (only when input is empty & not loading) */}
          {inputValue.length === 0 && !isLoading && (
            <div className="px-4 py-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {quickSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickReply(suggestion)}
                  className="text-[10.5px] bg-white dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-1 rounded-full border border-slate-200 dark:border-slate-700 text-left transition-colors font-sans truncate max-w-full"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form 
            onSubmit={handleSubmit}
            className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Posez votre question sur le CGFAOPAM..."
              disabled={isLoading}
              className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-600 border border-transparent dark:border-slate-700"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="p-2 rounded-xl bg-blue-800 hover:bg-blue-700 text-white disabled:bg-slate-200 disabled:text-slate-400 dark:disabled:bg-slate-800 dark:disabled:text-slate-600 transition-colors flex-shrink-0 cursor-pointer"
              aria-label="Envoyer"
              id="ai-send-btn"
            >
              <Send size="16" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-blue-800 hover:bg-blue-700 hover:scale-105 active:scale-95 text-white flex items-center justify-center shadow-xl border-2 border-amber-400 transition-all cursor-pointer group"
        aria-label="Ouvrir le chat avec l'IA"
        id="ai-chat-toggle-btn"
      >
        {isOpen ? (
          <X size="24" className="transition-transform duration-300" />
        ) : (
          <div className="relative">
            <MessageSquare size="24" className="transition-transform duration-300" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
            </span>
          </div>
        )}
      </button>
    </div>
  );
}
