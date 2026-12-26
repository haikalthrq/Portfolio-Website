import { useEffect, useId, useState } from 'react';
import { ExternalLink, FileSearch, ShieldCheck } from 'lucide-react';

interface CitationRow {
  id: string;
  segment: string;
  value: string;
  claimRef: '[1]' | '[2]';
  claimLabel: 'Claim [1]' | 'Claim [2]';
}

const QUERY_TEXT =
  "Summarize DKI Jakarta's May 2026 Open Unemployment Rate (TPT) overall and by gender.";

const SOURCE_CITATION =
  'Berita Resmi Statistik Provinsi DKI Jakarta, August 2026 — Page 109';

const CITATION_ROWS: readonly CitationRow[] = [
  {
    id: 'overall',
    segment: 'Overall (DKI Jakarta)',
    value: '5.79%',
    claimRef: '[1]',
    claimLabel: 'Claim [1]',
  },
  {
    id: 'male',
    segment: 'Male',
    value: '6.43%',
    claimRef: '[2]',
    claimLabel: 'Claim [2]',
  },
  {
    id: 'female',
    segment: 'Female',
    value: '4.85%',
    claimRef: '[2]',
    claimLabel: 'Claim [2]',
  },
];

interface RingkasCitationProofProps {
  compact?: boolean;
}

export default function RingkasCitationProof({
  compact = false,
}: RingkasCitationProofProps) {
  const [hydrated, setHydrated] = useState(false);
  const [inspecting, setInspecting] = useState(false);
  const [announcement, setAnnouncement] = useState('');
  const sourceRegionId = useId();
  const captionId = useId();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const handleToggle = () => {
    setInspecting((prev) => {
      const next = !prev;
      setAnnouncement(
        next
          ? 'Source inspection active: 3 cited values highlighted from Berita Resmi Statistik Provinsi DKI Jakarta, August 2026, page 109 (Claim 1: overall 5.79%; Claim 2: male 6.43%, female 4.85%).'
          : 'Source inspection turned off. Primary-source table remains visible.',
      );
      return next;
    });
  };

  return (
    <div
      className="ringkas-proof rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface)]"
      aria-label="RINGKAS verified citation proof"
    >
      {/* Top archival header bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2 sm:px-5">
        <div className="flex items-center gap-1.5 whitespace-nowrap">
          <span className="font-mono-meta text-[length:var(--text-xs)] font-semibold uppercase tracking-[0.05em] text-[var(--ink)]">
            RINGKAS
          </span>
          <span className="text-[var(--ink-muted)]" aria-hidden="true">
            ·
          </span>
          <span className="font-mono-meta text-[length:var(--text-xs)] text-[var(--ink-muted)]">
            Proof
          </span>
        </div>

        <span className="status-pill status-pill--verified">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Verified · BPS DKI Jakarta
        </span>
      </div>

      <div className={compact ? 'space-y-3 p-4' : 'space-y-3 p-4 sm:px-5 sm:py-4'}>
        {/* Query block */}
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
          <p className="m-0 font-mono-meta text-[length:var(--text-xs)] font-medium uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Query
          </p>
          <p className="m-0 mt-0.5 text-[length:var(--text-sm)] font-medium leading-snug text-[var(--ink)]">
            &ldquo;{QUERY_TEXT}&rdquo;
          </p>
        </div>

        {/* Grounded answer excerpt — strictly matched to Claims [1]–[2] */}
        <div>
          <p className="m-0 font-mono-meta text-[length:var(--text-xs)] font-medium uppercase tracking-[0.05em] text-[var(--ink-muted)]">
            Grounded Answer Excerpt
          </p>
          <p className="m-0 mt-1 text-[length:var(--text-sm)] leading-[1.5] text-[var(--ink)]">
            In May 2026, DKI Jakarta&rsquo;s Open Unemployment Rate (TPT) stood at{' '}
            <strong className="font-mono-meta font-semibold text-[var(--ink)]">
              5.79%
            </strong>{' '}
            <span className="font-mono-meta text-[length:var(--text-xs)] font-semibold text-[var(--accent)]">
              [1]
            </span>{' '}
            overall, with Male TPT at{' '}
            <strong className="font-mono-meta font-semibold text-[var(--ink)]">
              6.43%
            </strong>{' '}
            <span className="font-mono-meta text-[length:var(--text-xs)] font-semibold text-[var(--accent)]">
              [2]
            </span>{' '}
            and Female TPT at{' '}
            <strong className="font-mono-meta font-semibold text-[var(--ink)]">
              4.85%
            </strong>{' '}
            <span className="font-mono-meta text-[length:var(--text-xs)] font-semibold text-[var(--accent)]">
              [2]
            </span>
            .
          </p>
        </div>

        {/* Provenance status bar (static label without JS; button mounted only after hydration) */}
        <div className="flex min-h-[2.25rem] flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
          {hydrated ? (
            <>
              <button
                type="button"
                aria-pressed={inspecting}
                aria-controls={sourceRegionId}
                onClick={handleToggle}
                className={[
                  'inline-flex items-center gap-2 rounded-[var(--radius-sm)] border px-3 py-1.5 font-mono-meta text-[length:var(--text-xs)] font-medium',
                  inspecting
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[#FFFFFF] hover:bg-[var(--accent-hover)]'
                    : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]',
                ].join(' ')}
              >
                <FileSearch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Inspect source</span>
              </button>

              <span
                className={[
                  'font-mono-meta text-[length:var(--text-xs)]',
                  inspecting
                    ? 'font-semibold text-[var(--status-verified)]'
                    : 'text-[var(--ink-muted)]',
                ].join(' ')}
              >
                {inspecting ? 'Page 109 · 3 cited rows' : 'Page 109 · 2 claims'}
              </span>
            </>
          ) : (
            <p className="m-0 font-mono-meta text-[length:var(--text-xs)] text-[var(--ink-muted)]">
              Primary source · p. 109 · Verified claims [1]–[2]
            </p>
          )}
        </div>

        <p aria-live="polite" className="visually-hidden">
          {announcement}
        </p>

        {/* Primary-source table — always rendered & readable without JS */}
        <div
          id={sourceRegionId}
          className="editorial-table-wrap min-w-0 rounded-[var(--radius-md)] border border-[var(--border)]"
          tabIndex={0}
          role="region"
          aria-labelledby={captionId}
        >
          <table className="w-full min-w-[16rem] border-collapse text-left text-[length:var(--text-xs)]">
            <caption
              id={captionId}
              className="border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 text-left font-mono-meta text-[length:var(--text-xs)] text-[var(--ink-muted)]"
            >
              Source: <em>{SOURCE_CITATION}</em>
            </caption>
            <thead>
              <tr className="border-b border-[var(--border-strong)] bg-[var(--surface-subtle)]">
                <th
                  scope="col"
                  className="px-2.5 py-1.5 font-mono-meta font-semibold text-[var(--ink)]"
                >
                  Segment
                </th>
                <th
                  scope="col"
                  className="px-2.5 py-1.5 text-right font-mono-meta font-semibold text-[var(--ink)]"
                >
                  TPT
                </th>
                <th
                  scope="col"
                  className="px-2.5 py-1.5 text-right font-mono-meta font-semibold text-[var(--ink)]"
                >
                  Claim
                </th>
              </tr>
            </thead>
            <tbody>
              {CITATION_ROWS.map((row) => {
                const isClaimOne = row.claimRef === '[1]';
                return (
                  <tr
                    key={row.id}
                    data-cited={inspecting ? 'true' : 'false'}
                    data-claim={row.claimRef}
                    className={[
                      'border-b border-[var(--border)] align-middle last:border-b-0',
                      !inspecting
                        ? 'bg-[var(--surface)]'
                        : isClaimOne
                          ? 'bg-[var(--accent-soft)]'
                          : 'bg-[var(--surface-subtle)]',
                    ].join(' ')}
                  >
                    <td
                      className={[
                        'px-2.5 py-2 font-medium text-[var(--ink)]',
                        !inspecting
                          ? ''
                          : isClaimOne
                            ? 'shadow-[inset_3px_0_0_var(--accent)]'
                            : 'shadow-[inset_3px_0_0_var(--ink)]',
                      ].join(' ')}
                    >
                      <span className="block leading-snug">{row.segment}</span>
                    </td>
                    <td className="px-2.5 py-2 text-right font-mono-meta font-semibold whitespace-nowrap text-[var(--ink)]">
                      {row.value}
                    </td>
                    <td className="px-2.5 py-2 text-right font-mono-meta whitespace-nowrap">
                      {inspecting ? (
                        <span
                          className={[
                            'inline-flex items-center rounded-[var(--radius-sm)] border bg-[var(--surface)] px-1.5 py-0.5 font-semibold',
                            isClaimOne
                              ? 'border-[var(--accent)] text-[var(--status-verified)]'
                              : 'border-dashed border-[var(--ink)] text-[var(--ink)]',
                          ].join(' ')}
                        >
                          {row.claimLabel}
                        </span>
                      ) : (
                        <span className="text-[var(--ink-muted)]">{row.claimRef}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Disclosure & external verification links */}
        <div className="space-y-1.5 border-t border-[var(--border)] pt-2.5 text-[length:var(--text-xs)] leading-snug text-[var(--ink-muted)]">
          <p className="m-0">
            Stored verified example from{' '}
            <strong className="font-medium text-[var(--ink)]">ringkasdata.com</strong>{' '}
            (accessed 20 Dec 2026), excerpting the 2 visible claim records (Claims [1]&ndash;[2]);
            free-form queries require login. Independent project using public BPS data &mdash;
            not an official BPS portal.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href="https://ringkasdata.com"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link gap-1 font-mono-meta font-medium underline underline-offset-4"
            >
              <span>ringkasdata.com</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="visually-hidden"> (opens in new tab)</span>
            </a>
            <a
              href="https://github.com/haikalthrq/ringkas-showcase"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive-link gap-1 font-mono-meta font-medium underline underline-offset-4"
            >
              <span>ringkas-showcase</span>
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="visually-hidden"> (opens in new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
