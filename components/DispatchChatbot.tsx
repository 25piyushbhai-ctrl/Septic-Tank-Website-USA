'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  DollarSign,
  Home,
  Info,
  MessageSquare,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import clientConfig from '@/src/config/clientConfig';
import {
  DEMO_DISPATCH_NOTICE,
  getQuickRepliesForStep,
  type QuickReplyOption,
} from '@/lib/dispatchBot';
import { formatTelHref } from '@/lib/septicLogic';
import { useDispatchChat } from './DispatchChatContext';

function QuickReplyIcon({ id }: { id: string }) {
  switch (id) {
    case 'emergency':
      return (
        <AlertTriangle
          className="h-3.5 w-3.5 text-[#EA580C] shrink-0"
          aria-hidden="true"
        />
      );
    case 'pumping':
      return (
        <Calendar className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
      );
    case 'price':
      return (
        <DollarSign
          className="h-3.5 w-3.5 text-emerald-600 shrink-0"
          aria-hidden="true"
        />
      );
    case 'inspection':
      return (
        <Home className="h-3.5 w-3.5 text-slate-700 shrink-0" aria-hidden="true" />
      );
    default:
      return null;
  }
}

export function DispatchChatbot() {
  const {
    isOpen,
    botState,
    toggleChat,
    closeChat,
    sendQuickReply,
    sendMessage,
    resetChat,
  } = useDispatchChat();
  const [inputValue, setInputValue] = useState('');
  const threadRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const frameId = requestAnimationFrame(() => {
      if (threadRef.current) {
        threadRef.current.scrollTop = threadRef.current.scrollHeight;
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [botState.messages.length, isOpen]);

  const quickReplies = getQuickRepliesForStep(botState, clientConfig);

  const handleQuickReply = (option: QuickReplyOption) => {
    sendQuickReply(option);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    sendMessage(inputValue);
    setInputValue('');
  };

  const handleReset = () => {
    resetChat();
    setInputValue('');
  };

  const stepProgress =
    botState.step === 'topic'
      ? 0
      : botState.step === 'urgency'
        ? 1
        : botState.step === 'location'
          ? 2
          : botState.step === 'phone'
            ? 3
            : 4;

  const placeholderText =
    botState.step === 'phone'
      ? 'Enter your 10-digit phone number...'
      : botState.step === 'location'
        ? `Enter neighborhood or street in ${clientConfig.city}...`
        : 'Type your question or reply...';

  return (
    <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="24/7 Dispatch Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[min(560px,calc(100vh-160px))] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold tracking-tight text-white truncate">
                  24/7 Dispatch Assistant
                </h2>
                <p className="text-xs text-slate-300 truncate">
                  {clientConfig.companyName} · {clientConfig.city}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Restart dispatch chat"
                  title="Restart conversation"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeChat}
                  aria-label="Close dispatch assistant"
                  className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* 3-step Progress Strip */}
            {stepProgress > 0 && (
              <div className="bg-slate-50 border-b border-slate-200 px-4 py-2 flex items-center justify-between text-xs text-slate-700">
                <span>
                  {botState.step === 'confirmed'
                    ? clientConfig.demoMode
                      ? 'Demo Request Preview'
                      : 'Priority Alert Sent'
                    : `Dispatch Triage · Step ${Math.min(stepProgress, 3)} of 3`}
                </span>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {[1, 2, 3].map((idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 w-6 rounded-full transition-colors ${
                        stepProgress >= idx ? 'bg-sky-600' : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Messages Thread */}
            <div
              ref={threadRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-slate-50/50"
            >
              {botState.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-slate-900 text-white rounded-br-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm shadow-2xs'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {/* Structured Confirmation Summary */}
                    {msg.meta && (
                      <div className="mt-3 pt-3 border-t border-slate-200 space-y-1.5 text-xs text-slate-700">
                        {msg.meta.isDemo ? (
                          <div className="flex items-start gap-1.5 font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg p-2">
                            <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{DEMO_DISPATCH_NOTICE}</span>
                          </div>
                        ) : (
                          msg.meta.ticketId && (
                            <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                              <CheckCircle2
                                className="h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Dispatch Ticket #{msg.meta.ticketId}</span>
                            </div>
                          )
                        )}
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1">
                          <span className="text-slate-600">Service:</span>
                          <span className="font-medium text-slate-900">
                            {msg.meta.serviceTitle}
                          </span>
                          <span className="text-slate-600">Location:</span>
                          <span className="font-medium text-slate-900">
                            {msg.meta.location}
                          </span>
                          <span className="text-slate-600">Callback:</span>
                          <span className="font-mono font-medium text-slate-900 tabular-nums">
                            {msg.meta.phone}
                          </span>
                          <span className="text-slate-600">Ballpark:</span>
                          <span className="font-mono font-semibold text-sky-700 tabular-nums">
                            {msg.meta.estimateLabel}
                          </span>
                        </div>
                        <div className="pt-2">
                          <a
                            href={formatTelHref(clientConfig.phoneNumber)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C] hover:text-[#9A3412] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]"
                          >
                            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>
                              Need immediate voice dispatch? Call{' '}
                              {clientConfig.phoneNumber}
                            </span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Quick-Reply Buttons */}
              {quickReplies.length > 0 && (
                <div className="pt-1 flex flex-wrap gap-2">
                  {quickReplies.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleQuickReply(option)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-sky-50 border border-slate-300 hover:border-sky-500 text-xs font-semibold text-slate-800 transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                    >
                      <QuickReplyIcon id={option.id} />
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {botState.step === 'confirmed' && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-xs font-semibold text-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start Another Request</span>
                  </button>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSend}
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
            >
              <label htmlFor="dispatch-chat-input" className="sr-only">
                Message 24/7 Dispatch Assistant
              </label>
              <input
                ref={inputRef}
                id="dispatch-chat-input"
                type={botState.step === 'phone' ? 'tel' : 'text'}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={placeholderText}
                className="flex-1 min-w-0 h-10 px-3 rounded-lg border border-slate-300 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#EA580C]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={toggleChat}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? 'Close 24/7 Dispatch Assistant'
            : 'Open 24/7 Dispatch Assistant'
        }
        className="inline-flex items-center gap-2 sm:gap-2.5 h-11 sm:h-12 px-3.5 sm:px-4 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl border border-slate-700/80 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-600"
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span className="text-sm font-semibold whitespace-nowrap">
              Close Assistant
            </span>
          </>
        ) : (
          <>
            <MessageSquare
              className="h-4 w-4 text-[#EA580C] shrink-0"
              aria-hidden="true"
            />
            <span className="text-xs sm:text-sm font-semibold whitespace-nowrap sm:hidden">
              Dispatch
            </span>
            <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
              24/7 Dispatch Assistant
            </span>
          </>
        )}
      </button>
    </div>
  );
}
