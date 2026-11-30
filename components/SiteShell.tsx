'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { MotionConfig, motion } from 'motion/react';
import { DispatchChatProvider } from './DispatchChatContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';
import { DispatchChatbot } from './DispatchChatbot';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <DispatchChatProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 overflow-x-clip">
          <Navbar />
          <motion.main
            key={pathname}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1"
          >
            {children}
          </motion.main>
          <Footer />
          <MobileActionBar />
          <DispatchChatbot />
        </div>
      </DispatchChatProvider>
    </MotionConfig>
  );
}
