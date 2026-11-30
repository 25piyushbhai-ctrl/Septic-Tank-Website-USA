'use client';
import React from 'react';
import { MessageSquare, Phone, X } from 'lucide-react';
import clientConfig from '@/src/config/clientConfig';
import { formatTelHref } from '@/lib/septicLogic';
import { useDispatchChat } from './DispatchChatContext';

// This is an informational panel only; no message or request is sent.
export function DispatchChatbot() {
  const { isOpen, toggleChat, closeChat } = useDispatchChat();
  return <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 right-4 md:right-6 z-50 flex flex-col items-end">
    {isOpen && <section role="dialog" aria-label="Contact assistance" className="mb-3 w-[calc(100vw-2rem)] sm:w-80 max-h-[calc(100vh-11rem)] overflow-auto bg-white border border-slate-200 rounded-2xl shadow-xl p-5"><div className="flex justify-between items-start gap-4"><h2 className="font-display font-bold text-lg">Need help?</h2><button onClick={closeChat} className="min-w-11 min-h-11 flex items-center justify-center rounded-lg hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700" aria-label="Close help"><X size={20}/></button></div><p className="text-sm text-slate-700 mt-2">For service or a sewage backup, call {clientConfig.companyName} directly. This panel does not send messages.</p><a href={formatTelHref(clientConfig.phoneNumber)} className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-4 text-white font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700"><Phone size={17}/> {clientConfig.phoneNumber}</a></section>}
    <button onClick={toggleChat} aria-expanded={isOpen} aria-label={isOpen ? 'Close help' : 'Open help'} className="min-h-12 min-w-12 rounded-full bg-slate-900 text-white shadow-lg flex items-center justify-center hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">{isOpen ? <X size={20}/> : <MessageSquare size={20}/>}</button>
  </div>;
}
