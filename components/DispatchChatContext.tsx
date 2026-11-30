'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import clientConfig from '@/src/config/clientConfig';
import {
  createInitialBotState,
  processBotInput,
  type DispatchBotState,
  type QuickReplyOption,
} from '@/lib/dispatchBot';
import type { ServiceId } from '@/lib/septicLogic';

interface DispatchChatContextValue {
  isOpen: boolean;
  botState: DispatchBotState;
  openChat: (presetTopic?: { label: string; serviceId?: ServiceId }) => void;
  closeChat: () => void;
  toggleChat: () => void;
  sendQuickReply: (option: QuickReplyOption) => void;
  sendMessage: (text: string) => void;
  resetChat: () => void;
}

const DispatchChatContext = createContext<DispatchChatContextValue | null>(null);

export function DispatchChatProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [botState, setBotState] = useState<DispatchBotState>(() =>
    createInitialBotState(clientConfig)
  );

  const openChat = useCallback(
    (presetTopic?: { label: string; serviceId?: ServiceId }) => {
      if (presetTopic) {
        setBotState((prev) => {
          const base =
            prev.step === 'topic' ? prev : createInitialBotState(clientConfig);
          return processBotInput(base, presetTopic.label, clientConfig, {
            serviceId: presetTopic.serviceId,
          });
        });
      }
      setIsOpen(true);
    },
    []
  );

  const closeChat = useCallback(() => setIsOpen(false), []);
  const toggleChat = useCallback(() => setIsOpen((prev) => !prev), []);

  const sendQuickReply = useCallback((option: QuickReplyOption) => {
    setBotState((prev) =>
      processBotInput(prev, option.value, clientConfig, {
        serviceId: option.serviceId,
        urgency: option.urgency,
      })
    );
  }, []);

  const sendMessage = useCallback((text: string) => {
    setBotState((prev) => processBotInput(prev, text, clientConfig));
  }, []);

  const resetChat = useCallback(() => {
    setBotState(createInitialBotState(clientConfig));
  }, []);

  return (
    <DispatchChatContext.Provider
      value={{
        isOpen,
        botState,
        openChat,
        closeChat,
        toggleChat,
        sendQuickReply,
        sendMessage,
        resetChat,
      }}
    >
      {children}
    </DispatchChatContext.Provider>
  );
}

export function useDispatchChat() {
  const ctx = useContext(DispatchChatContext);
  if (!ctx) {
    throw new Error('useDispatchChat must be used inside DispatchChatProvider');
  }
  return ctx;
}
