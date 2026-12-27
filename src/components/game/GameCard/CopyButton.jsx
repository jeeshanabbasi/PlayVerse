import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export function CopyButton({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80 text-text-secondary transition-all duration-200 hover:border-primary/40 hover:text-primary"
      title="Copy game link"
      aria-label={copied ? 'Game link copied' : 'Copy game link'}
    >
      {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

export default CopyButton;
