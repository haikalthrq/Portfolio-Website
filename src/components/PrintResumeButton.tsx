import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';

export default function PrintResumeButton() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print print:hidden inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-2 font-mono-meta text-[length:var(--text-xs)] font-semibold text-[#FFFFFF] whitespace-nowrap hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)]"
    >
      <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Print / Save CV as PDF</span>
    </button>
  );
}
