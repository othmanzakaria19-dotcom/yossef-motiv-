import React from 'react';
import { DiamondSeparator } from './BrandMark';

interface AnnouncementBarProps {
  messages: string[];
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ messages }) => {
  const validMessages = messages.map((m) => m.trim()).filter(Boolean);
  if (validMessages.length === 0) return null;

  const items = [...validMessages, ...validMessages, ...validMessages, ...validMessages];

  return (
    <div className="w-full bg-[#0A0A0C] text-white h-9 overflow-hidden flex items-center relative z-40">
      <div className="animate-fone-marquee flex items-center gap-7 whitespace-nowrap text-[11px] font-bold tracking-[0.06em]">
        {items.map((text, idx) => (
          <React.Fragment key={idx}>
            <span>{text}</span>
            <DiamondSeparator />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
