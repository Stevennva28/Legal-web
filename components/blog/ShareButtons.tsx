'use client';

import { Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import { useState } from 'react';

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      color: 'hover:bg-blue-600',
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      color: 'hover:bg-blue-400',
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      color: 'hover:bg-blue-700',
    },
  ];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-charcoal-700">Chia sẻ:</span>

      {shareLinks.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-charcoal-700 transition ${link.color} hover:text-white`}
            aria-label={`Chia sẻ lên ${link.name}`}
          >
            <Icon className="w-5 h-5" />
          </a>
        );
      })}

      <button
        onClick={copyToClipboard}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 text-charcoal-700 hover:bg-teal-900 hover:text-white transition"
        aria-label="Sao chép link"
      >
        <LinkIcon className="w-5 h-5" />
      </button>

      {copied && (
        <span className="text-sm text-success animate-fade-in">Đã sao chép!</span>
      )}
    </div>
  );
}
