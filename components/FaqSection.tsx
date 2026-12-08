'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FAQ_ITEMS, FAQ_TOPICS, type FaqTopic } from '@/lib/faq-data';
import {
  getDefaultConfig,
  type StickerDefinition,
} from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';
import { RevealMoment, useHydratedReducedMotion } from './MotionPrimitives';

interface FaqSectionProps {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}

export function FaqSection({ stickers, onSelectSticker }: FaqSectionProps) {
  const [activeTopic, setActiveTopic] = useState<FaqTopic>('All');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const reducedMotion = useHydratedReducedMotion();

  const openSourceSticker = useMemo(
    () => stickers.find((s) => s.id === 'open-source-heart') ?? stickers[0],
    [stickers]
  );

  const visibleItems = useMemo(
    () =>
      activeTopic === 'All'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.topic === activeTopic),
    [activeTopic]
  );

  const handleSelectTopic = (topic: FaqTopic) => {
    setActiveTopic(topic);
    const nextList =
      topic === 'All'
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.topic === topic);
    if (!nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0]?.id ?? null);
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-x-clip bg-transparent py-16 lg:py-24 transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <RevealMoment>
              <p className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA]">
                FAQ
              </p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl text-balance"
              >
                Common questions.
              </h2>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-neutral-400 max-w-[36ch]">
                Licensing, customization, and setup.
              </p>

              {/* Topic filter bar */}
              <div
                role="tablist"
                aria-label="Filter FAQ by topic"
                className="mt-6 flex flex-wrap items-center gap-1.5"
              >
                {FAQ_TOPICS.map((topic) => {
                  const isActive = activeTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTopic(topic)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6] ${
                        isActive
                          ? 'bg-[#111111] text-white dark:bg-white dark:text-neutral-950'
                          : 'border border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] text-[#475569] dark:text-neutral-400 hover:text-[#0F172A] dark:hover:text-white hover:border-[#CBD5E1] dark:hover:border-neutral-700'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              {/* Tasteful interactive open-source specimen callout */}
              {openSourceSticker && (
                <div className="mt-8 pt-6 border-t border-[#E4E7EC] dark:border-neutral-800/90 flex items-center gap-3.5">
                  <motion.button
                    type="button"
                    onClick={() => onSelectSticker(openSourceSticker)}
                    title={`Inspect ${openSourceSticker.name}`}
                    aria-label={`Inspect ${openSourceSticker.name} sticker`}
                    whileHover={reducedMotion ? undefined : { scale: 1.1, rotate: -6 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                    className="shrink-0 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <StickerRenderer
                      sticker={openSourceSticker}
                      instanceId="faq-open-source"
                      config={{ ...getDefaultConfig(openSourceSticker), size: 50 }}
                    />
                  </motion.button>
                  <div className="text-xs leading-relaxed text-[#64748B] dark:text-neutral-400">
                    <p className="font-medium text-[#0F172A] dark:text-neutral-200">
                      Open source under MIT
                    </p>
                    <div className="mt-0.5 flex items-center gap-3">
                      <Link
                        href="/changelog"
                        prefetch={true}
                        className="inline-flex items-center gap-0.5 text-[#2563EB] dark:text-[#60A5FA] hover:underline underline-offset-4"
                      >
                        <span>Changelog</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/privacy"
                        prefetch={true}
                        className="hover:text-[#0F172A] dark:hover:text-white transition-colors"
                      >
                        Privacy Policy
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </RevealMoment>
          </div>

          {/* Right Architectural Accordion */}
          <div className="lg:col-span-8">
            <RevealMoment delay={0.05}>
              <div className="divide-y divide-[#E4E7EC] dark:divide-neutral-800/90 border-t border-b border-[#E4E7EC] dark:border-neutral-800/90">
                {visibleItems.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-button-${item.id}`;

                  return (
                    <div key={item.id} className="group">
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenId(isOpen ? null : item.id)}
                          className="flex w-full items-start justify-between gap-6 py-5 text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB] dark:focus-visible:ring-[#3B82F6]"
                        >
                          <span className="flex flex-col gap-1">
                            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#64748B] dark:text-neutral-500">
                              {item.topic}
                            </span>
                            <span className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#0F172A] dark:text-neutral-100 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">
                              {item.question}
                            </span>
                          </span>

                          <span
                            aria-hidden="true"
                            className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all ${
                              isOpen
                                ? 'border-[#2563EB]/30 bg-[#2563EB]/10 text-[#2563EB] dark:border-[#3B82F6]/40 dark:bg-[#3B82F6]/15 dark:text-[#60A5FA]'
                                : 'border-[#E2E8F0] dark:border-neutral-800 bg-white dark:bg-[#141414] text-[#475569] dark:text-neutral-400 group-hover:border-[#CBD5E1] dark:group-hover:border-neutral-700'
                            }`}
                          >
                            <Plus
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isOpen ? 'rotate-45' : 'rotate-0'
                              }`}
                            />
                          </span>
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={
                              reducedMotion
                                ? { opacity: 1 }
                                : { height: 0, opacity: 0 }
                            }
                            animate={
                              reducedMotion
                                ? { opacity: 1 }
                                : { height: 'auto', opacity: 1 }
                            }
                            exit={
                              reducedMotion
                                ? { opacity: 0 }
                                : { height: 0, opacity: 0 }
                            }
                            transition={{
                              duration: reducedMotion ? 0 : 0.22,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-10 text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-neutral-400 max-w-[65ch]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </RevealMoment>
          </div>
        </div>
      </div>
    </section>
  );
}
