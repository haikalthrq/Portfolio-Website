import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
}

function legacyCopyText(text: string): boolean {
  const prevFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  textarea.style.top = '0';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  let success = false;
  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const execCopy = Reflect.get(document, 'execCommand') as
      | ((commandId: string) => boolean)
      | undefined;
    success =
      typeof execCopy === 'function' ? execCopy.call(document, 'copy') : false;
  } catch {
    success = false;
  } finally {
    document.body.removeChild(textarea);
    if (prevFocus && prevFocus.isConnected) {
      prevFocus.focus();
    }
  }
  return success;
}

export default function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [hydrated, setHydrated] = useState(false);
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [announcement, setAnnouncement] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setHydrated(true);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  if (!hydrated) {
    return null;
  }

  const scheduleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus('idle');
      setAnnouncement('');
      timerRef.current = null;
    }, 2500);
  };

  const handleCopy = async () => {
    let copied = false;

    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === 'function'
    ) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        copied = legacyCopyText(email);
      }
    } else if (typeof document !== 'undefined') {
      copied = legacyCopyText(email);
    }

    if (copied) {
      setStatus('copied');
      setAnnouncement(`Copied ${email} to clipboard.`);
    } else {
      setStatus('error');
      setAnnouncement(`Could not copy automatically. Use the mailto link for ${email}.`);
    }
    scheduleReset();
  };

  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={status === 'copied' ? `Copied ${email}` : `Copy email address ${email}`}
        className={[
          'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border px-2.5 py-1 font-mono-meta text-[length:var(--text-xs)] font-medium',
          status === 'copied'
            ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--status-verified)]'
            : status === 'error'
              ? 'border-[var(--status-caution)] bg-[var(--surface)] text-[var(--status-caution)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]',
        ].join(' ')}
      >
        {status === 'copied' ? (
          <>
            <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : status === 'error' ? (
          <span>Copy failed</span>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
      <span aria-live="polite" className="visually-hidden">
        {announcement}
      </span>
    </span>
  );
}
