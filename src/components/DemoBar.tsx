'use client';

import { useUser } from '@/contexts/UserContext';

export default function DemoBar() {
  const { user, setSubscription } = useUser();
  const isPro = user.subscription === 'pro';

  return (
    <div
      style={{
        background: 'rgba(0,255,65,0.08)',
        borderBottom: '1px solid rgba(0,255,65,0.25)',
        padding: '6px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 8,
      }}
    >
      <span
        style={{
          fontFamily: 'monospace',
          fontSize: 11,
          color: '#00FF41',
          letterSpacing: '0.12em',
        }}
      >
        ▶ DEMO MODE — standalone build · data is simulated
      </span>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          TIER:
        </span>
        <button
          onClick={() => setSubscription('free')}
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            padding: '2px 10px',
            border: '1px solid rgba(0,255,65,0.4)',
            background: !isPro ? '#00FF41' : 'transparent',
            color: !isPro ? '#000' : 'rgba(0,255,65,0.7)',
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          FREE
        </button>
        <button
          onClick={() => setSubscription('pro')}
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            padding: '2px 10px',
            border: '1px solid rgba(0,255,65,0.4)',
            background: isPro ? '#00FF41' : 'transparent',
            color: isPro ? '#000' : 'rgba(0,255,65,0.7)',
            cursor: 'pointer',
            letterSpacing: '0.08em',
          }}
        >
          PRO
        </button>
      </div>
    </div>
  );
}
