'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/contexts/UserContext';
import FMScoreBadge from './FMScoreBadge';
import DemoBar from './DemoBar';

const TABS = [
  { label: 'PROOF', href: '/record-kit/proof', tier: 'free' as const },
  { label: 'NARRATIVE', href: '/record-kit/narrative', tier: 'pro' as const },
  { label: 'JOBS', href: '/record-kit/jobs', tier: 'pro' as const },
];

export default function RecordKitShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      <DemoBar />

      {/* Top bar */}
      <div
        style={{
          borderBottom: '1px solid rgba(0,255,65,0.2)',
          padding: '12px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link
            href="/dashboard"
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(0,255,65,0.5)',
              textDecoration: 'none',
              letterSpacing: '0.1em',
            }}
          >
            ← DASHBOARD
          </Link>
          <span style={{ color: 'rgba(255,255,255,0.15)' }}>/</span>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 13,
              color: '#00FF41',
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            📄 RECORD KIT
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.4)',
              letterSpacing: '0.08em',
            }}
          >
            {user.name}
          </span>
          <FMScoreBadge score={user.fmScore} size="sm" />
        </div>
      </div>

      {/* Tab nav */}
      <div
        style={{
          borderBottom: '1px solid rgba(0,255,65,0.15)',
          padding: '0 24px',
          display: 'flex',
          gap: 0,
        }}
      >
        {TABS.map((tab) => {
          const isActive = pathname.startsWith(tab.href);
          const isPro = tab.tier === 'pro';

          return (
            <Link
              key={tab.href}
              href={tab.href}
              style={{
                fontFamily: 'monospace',
                fontSize: 12,
                letterSpacing: '0.12em',
                padding: '14px 20px',
                textDecoration: 'none',
                color: isActive ? '#00FF41' : 'rgba(255,255,255,0.4)',
                borderBottom: isActive
                  ? '2px solid #00FF41'
                  : '2px solid transparent',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'color 0.15s',
              }}
            >
              {tab.label}
              {isPro && (
                <span
                  style={{
                    fontSize: 9,
                    padding: '1px 5px',
                    border: '1px solid rgba(0,255,65,0.35)',
                    color: 'rgba(0,255,65,0.6)',
                    letterSpacing: '0.08em',
                  }}
                >
                  PRO
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* Page content */}
      <div style={{ padding: '32px 24px', maxWidth: 900, margin: '0 auto' }}>
        {children}
      </div>
    </div>
  );
}
