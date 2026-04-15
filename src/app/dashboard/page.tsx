'use client';

import Link from 'next/link';
import { useUser } from '@/contexts/UserContext';
import FMScoreBadge from '@/components/FMScoreBadge';
import DemoBar from '@/components/DemoBar';

const MODULES = [
  {
    icon: '📄',
    label: 'RECORD KIT',
    description: 'Proof doc · Narrative letter · Job search',
    href: '/record-kit/proof',
    status: 'ACTIVE',
    tier: 'FREE + PRO',
  },
  {
    icon: '📊',
    label: 'FM SCORE',
    description: 'Track your progress across 6 life domains',
    href: '#',
    status: 'COMING SOON',
    tier: 'FREE',
  },
  {
    icon: '✅',
    label: 'DAILY CHECK-IN',
    description: 'Log sobriety, employment, housing status',
    href: '#',
    status: 'COMING SOON',
    tier: 'FREE',
  },
  {
    icon: '👤',
    label: 'MY COACH',
    description: 'Connect with your assigned reentry coach',
    href: '#',
    status: 'COMING SOON',
    tier: 'PRO',
  },
];

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      <DemoBar />

      {/* Header */}
      <div
        style={{
          borderBottom: '1px solid rgba(0,255,65,0.2)',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(0,255,65,0.6)',
              letterSpacing: '0.15em',
              marginBottom: 4,
            }}
          >
            FELON&apos;S MELON
          </div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 22,
              fontWeight: 700,
              color: '#fff',
              letterSpacing: '0.05em',
            }}
          >
            DASHBOARD
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'rgba(0,255,65,0.04)',
            border: '1px solid rgba(0,255,65,0.2)',
            padding: '12px 16px',
          }}
        >
          <FMScoreBadge score={user.fmScore} size="md" />
          <div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 14,
                color: '#fff',
                fontWeight: 600,
              }}
            >
              {user.name}
            </div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 10,
                color: 'rgba(255,255,255,0.4)',
                letterSpacing: '0.08em',
                marginTop: 2,
              }}
            >
              COACH: {user.coachName} · {user.subscription.toUpperCase()} TIER
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div
        style={{
          borderBottom: '1px solid rgba(0,255,65,0.1)',
          padding: '16px 24px',
          display: 'flex',
          gap: 32,
          flexWrap: 'wrap',
          overflowX: 'auto',
        }}
      >
        {[
          { label: 'SOBRIETY', value: `${user.sobrietyDays} DAYS` },
          { label: 'EMPLOYMENT', value: user.employmentStatus.toUpperCase() },
          { label: 'HOUSING', value: user.housingStatus.toUpperCase() },
          { label: 'ARREST DATE', value: user.arrestDate },
        ].map((stat) => (
          <div key={stat.label}>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 10,
                color: 'rgba(255,255,255,0.35)',
                letterSpacing: '0.12em',
                marginBottom: 3,
              }}
            >
              {stat.label}
            </div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 13,
                color: '#00FF41',
                fontWeight: 600,
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Module grid */}
      <div style={{ padding: '32px 24px' }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.15em',
            marginBottom: 20,
          }}
        >
          QUICK ACCESS
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: 16,
          }}
        >
          {MODULES.map((mod) => {
            const isActive = mod.status === 'ACTIVE';

            const cardStyle: React.CSSProperties = {
              display: 'block',
              background: isActive ? 'rgba(0,255,65,0.04)' : 'rgba(255,255,255,0.02)',
              border: isActive
                ? '1px solid rgba(0,255,65,0.3)'
                : '1px solid rgba(255,255,255,0.08)',
              padding: 20,
              textDecoration: 'none',
              cursor: isActive ? 'pointer' : 'default',
              opacity: isActive ? 1 : 0.55,
              transition: 'border-color 0.15s, background 0.15s',
            };

            const cardContent = (
              <>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{mod.icon}</div>
                <div
                  style={{
                    fontFamily: 'monospace',
                    fontSize: 13,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    marginBottom: 6,
                  }}
                >
                  {mod.label}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: 'rgba(255,255,255,0.45)',
                    lineHeight: 1.5,
                    marginBottom: 12,
                  }}
                >
                  {mod.description}
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 9,
                      padding: '2px 7px',
                      border: `1px solid ${isActive ? '#00FF41' : 'rgba(255,255,255,0.2)'}`,
                      color: isActive ? '#00FF41' : 'rgba(255,255,255,0.4)',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {mod.status}
                  </span>
                  <span
                    style={{
                      fontFamily: 'monospace',
                      fontSize: 9,
                      color: 'rgba(255,255,255,0.3)',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {mod.tier}
                  </span>
                </div>
              </>
            );

            return isActive ? (
              <Link key={mod.label} href={mod.href} style={cardStyle}>
                {cardContent}
              </Link>
            ) : (
              <div key={mod.label} style={cardStyle}>
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
