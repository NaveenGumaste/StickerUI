'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS, FAQ_TOPICS, type FaqTopic } from '@/lib/faq-data';
import { getDefaultConfig, type StickerDefinition } from '@/lib/stickers/types';
import { StickerRenderer } from './StickerRenderer';

export function FaqSection({ stickers, onSelectSticker }: {
  stickers: StickerDefinition[];
  onSelectSticker: (sticker: StickerDefinition) => void;
}) {
  const [topic, setTopic] = useState<FaqTopic>('All');
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0].id);
  const items = FAQ_ITEMS.filter(item => topic === 'All' || item.topic === topic);
  const heart = stickers.find(s => s.id === 'open-source-heart');

  return (
    <section id="faq" className="su-section su-faq" aria-labelledby="faq-heading">
      <div className="wrap">
        <div>
          <h2 id="faq-heading">Common<br/> questions<span>.</span></h2>
          {heart && (
            <button onClick={() => onSelectSticker(heart)} aria-label={`Customize ${heart.name}`}>
              <StickerRenderer sticker={heart} instanceId="faq" config={{ ...getDefaultConfig(heart), size: 142 }} />
            </button>
          )}
        </div>
        <div>
          <div className="su-topics" role="group" aria-label="Filter questions by topic">
            {FAQ_TOPICS.map(value => (
              <button key={value} aria-pressed={topic === value} onClick={() => {
                setTopic(value);
                setOpen(FAQ_ITEMS.find(item => value === 'All' || item.topic === value)?.id ?? null);
              }}>{value}</button>
            ))}
          </div>
          {items.map(item => (
            <div className="su-answer" key={item.id}>
              <h3>
                <button id={`question-${item.id}`} aria-expanded={open === item.id}
                  aria-controls={item.id} onClick={() => setOpen(open === item.id ? null : item.id)}>
                  {item.question}<Plus size={22} aria-hidden />
                </button>
              </h3>
              <div id={item.id} role="region" aria-labelledby={`question-${item.id}`} hidden={open !== item.id}>
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
