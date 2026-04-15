'use client';

import { useState, useEffect, useCallback } from 'react';
import { useUser } from '@/contexts/UserContext';
import ProGateModal from '@/components/ProGateModal';
import { Job } from '@/lib/types';
import { US_STATES, OFFENSE_TYPES } from '@/lib/mockData';

const SELECT_STYLE = {
  background: 'rgba(0,255,65,0.03)',
  border: '1px solid rgba(0,255,65,0.25)',
  color: '#fff',
  fontFamily: 'monospace',
  fontSize: 12,
  padding: '8px 12px',
  outline: 'none',
  appearance: 'none' as const,
  minWidth: 140,
};

export default function JobsPage() {
  const { user } = useUser();
  const [showGate, setShowGate] = useState(false);
  const [state, setState] = useState('ALL');
  const [offenseType, setOffenseType] = useState('all');
  const [scoreFilter, setScoreFilter] = useState(true);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const isPro = user.subscription === 'pro';

  const fetchJobs = useCallback(async () => {
    if (!isPro) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({
        state,
        offense_type: offenseType,
        fm_score_min: scoreFilter ? String(user.fmScore) : '0',
      });
      const res = await fetch(`/api/record-kit/jobs?${params}`);
      const data = await res.json();
      setJobs(data.jobs ?? []);
      setTotal(data.total ?? 0);
    } catch (err) {
      console.error('Jobs fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [isPro, state, offenseType, scoreFilter, user.fmScore]);

  useEffect(() => {
    if (isPro) fetchJobs();
  }, [isPro, fetchJobs]);

  const isRealShot = (job: Job) => user.fmScore >= job.fm_score_minimum;

  return (
    <div>
      {showGate && <ProGateModal featureName="JOB SEARCH" onClose={() => setShowGate(false)} />}

      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: isPro ? 'rgba(0,255,65,0.6)' : 'rgba(255,165,0,0.7)',
            letterSpacing: '0.15em',
            marginBottom: 6,
          }}
        >
          {isPro ? 'PRO TIER · VERIFIED LISTINGS' : '🔒 PRO TIER REQUIRED'}
        </div>
        <h1
          style={{
            fontFamily: 'monospace',
            fontSize: 24,
            color: '#fff',
            fontWeight: 700,
            letterSpacing: '0.08em',
            margin: 0,
            marginBottom: 8,
          }}
        >
          JOB SEARCH
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.6 }}>
          Employers verified to hire people with records. Filtered by your offense type and FM
          Score. No surprise disqualifications after three rounds of interviews.
        </p>
      </div>

      {/* Filters */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
          marginBottom: 28,
          padding: '16px 18px',
          border: '1px solid rgba(0,255,65,0.15)',
          background: 'rgba(0,255,65,0.02)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 9,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.12em',
              marginBottom: 5,
            }}
          >
            STATE
          </div>
          <select
            value={state}
            onChange={(e) => setState(e.target.value)}
            style={SELECT_STYLE}
            disabled={!isPro}
          >
            {US_STATES.map((s) => (
              <option key={s} value={s} style={{ background: '#111' }}>
                {s === 'ALL' ? 'All States' : s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 9,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.12em',
              marginBottom: 5,
            }}
          >
            OFFENSE TYPE
          </div>
          <select
            value={offenseType}
            onChange={(e) => setOffenseType(e.target.value)}
            style={SELECT_STYLE}
            disabled={!isPro}
          >
            {OFFENSE_TYPES.map((o) => (
              <option key={o.value} value={o.value} style={{ background: '#111' }}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 9,
              color: 'rgba(255,255,255,0.35)',
              letterSpacing: '0.12em',
              marginBottom: 5,
            }}
          >
            SHOW MY REAL SHOTS ONLY
          </div>
          <button
            onClick={() => setScoreFilter((v) => !v)}
            disabled={!isPro}
            style={{
              padding: '8px 14px',
              fontFamily: 'monospace',
              fontSize: 11,
              border: '1px solid rgba(0,255,65,0.3)',
              background: scoreFilter ? 'rgba(0,255,65,0.12)' : 'transparent',
              color: scoreFilter ? '#00FF41' : 'rgba(255,255,255,0.4)',
              cursor: isPro ? 'pointer' : 'not-allowed',
              letterSpacing: '0.08em',
            }}
          >
            {scoreFilter ? '✓ FM SCORE ≥ ' + user.fmScore : 'SHOW ALL'}
          </button>
        </div>

        {isPro && (
          <button
            onClick={fetchJobs}
            style={{
              marginLeft: 'auto',
              padding: '8px 20px',
              background: '#00FF41',
              color: '#000',
              fontFamily: 'monospace',
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.1em',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            SEARCH
          </button>
        )}
      </div>

      {/* Gate state */}
      {!isPro && (
        <div
          style={{
            border: '1px solid rgba(0,255,65,0.2)',
            padding: '40px 32px',
            textAlign: 'center',
            background: 'rgba(0,255,65,0.02)',
          }}
        >
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 32,
              color: 'rgba(0,255,65,0.2)',
              marginBottom: 16,
            }}
          >
            🔒
          </div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 16,
              color: '#fff',
              fontWeight: 700,
              marginBottom: 8,
              letterSpacing: '0.08em',
            }}
          >
            PRO FEATURE
          </div>
          <p
            style={{
              fontSize: 14,
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 400,
              margin: '0 auto 24px',
              lineHeight: 1.6,
            }}
          >
            Job Search is a Pro feature. Your FM Score of{' '}
            <strong style={{ color: '#00FF41' }}>{user.fmScore}</strong> qualifies you for a
            discount on Pro.
          </p>
          <button
            onClick={() => setShowGate(true)}
            style={{
              padding: '12px 32px',
              background: '#00FF41',
              color: '#000',
              fontFamily: 'monospace',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            VIEW PRO PRICING
          </button>
          <div
            style={{
              marginTop: 12,
              fontFamily: 'monospace',
              fontSize: 10,
              color: 'rgba(255,255,255,0.25)',
            }}
          >
            Or toggle FREE → PRO in the demo bar above to preview
          </div>
        </div>
      )}

      {/* Loading */}
      {isPro && loading && (
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 13,
            color: 'rgba(0,255,65,0.6)',
            padding: '20px 0',
          }}
        >
          ⟳ SEARCHING VERIFIED LISTINGS...
        </div>
      )}

      {/* Results */}
      {isPro && !loading && jobs.length > 0 && (
        <>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.1em',
              marginBottom: 16,
            }}
          >
            {total} VERIFIED LISTING{total !== 1 ? 'S' : ''}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {jobs.map((job) => {
              const realShot = isRealShot(job);
              return (
                <div
                  key={job.job_id}
                  style={{
                    border: '1px solid rgba(0,255,65,0.2)',
                    padding: '18px 20px',
                    background: realShot ? 'rgba(0,255,65,0.03)' : 'rgba(255,255,255,0.01)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 16,
                  }}
                >
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <div
                        style={{
                          fontFamily: 'monospace',
                          fontSize: 14,
                          color: '#fff',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                        }}
                      >
                        {job.employer_name}
                      </div>
                      {job.ban_the_box && (
                        <span
                          style={{
                            fontFamily: 'monospace',
                            fontSize: 9,
                            padding: '1px 6px',
                            border: '1px solid #00FF41',
                            color: '#00FF41',
                            letterSpacing: '0.1em',
                          }}
                        >
                          BAN THE BOX
                        </span>
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: 'rgba(255,255,255,0.7)',
                        marginBottom: 6,
                      }}
                    >
                      {job.role_title}
                    </div>
                    <div
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 11,
                        color: 'rgba(255,255,255,0.35)',
                        display: 'flex',
                        gap: 16,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>📍 {job.location}</span>
                      <span>FM MIN: {job.fm_score_minimum}</span>
                      <span>
                        ACCEPTS:{' '}
                        {job.offense_types_allowed
                          .map((o) => o.toUpperCase())
                          .join(' · ')}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-end',
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '4px 10px',
                        border: `1px solid ${realShot ? '#00FF41' : 'rgba(255,255,255,0.2)'}`,
                        color: realShot ? '#00FF41' : 'rgba(255,255,255,0.35)',
                        letterSpacing: '0.1em',
                        background: realShot
                          ? 'rgba(0,255,65,0.08)'
                          : 'transparent',
                      }}
                    >
                      {realShot ? '✓ REAL SHOT' : '· LONG SHOT'}
                    </div>
                    <a
                      href={job.apply_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 11,
                        fontWeight: 700,
                        padding: '6px 16px',
                        background: '#00FF41',
                        color: '#000',
                        textDecoration: 'none',
                        letterSpacing: '0.1em',
                        cursor: 'pointer',
                      }}
                    >
                      APPLY →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Empty state */}
      {isPro && !loading && jobs.length === 0 && (
        <div
          style={{
            border: '1px solid rgba(0,255,65,0.15)',
            padding: '40px 32px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 14,
              color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.7,
            }}
          >
            No verified listings in your state yet.
            <br />
            Check back — we&apos;re adding employers weekly.
          </div>
        </div>
      )}
    </div>
  );
}
