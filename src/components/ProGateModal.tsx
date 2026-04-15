'use client';

import { useUser } from '@/contexts/UserContext';

interface ProGateModalProps {
  onClose: () => void;
  featureName: string;
}

function getDiscount(score: number): { pct: number; price: number } {
  if (score >= 70) return { pct: 40, price: 12 };
  if (score >= 50) return { pct: 25, price: 15 };
  return { pct: 10, price: 18 };
}

export default function ProGateModal({ onClose, featureName }: ProGateModalProps) {
  const { user, setSubscription } = useUser();
  const { pct, price } = getDiscount(user.fmScore);

  const handleUpgrade = () => {
    setSubscription('pro');
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#000',
          border: '1px solid rgba(0,255,65,0.4)',
          maxWidth: 440,
          width: '100%',
          padding: 32,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: '#00FF41',
              letterSpacing: '0.15em',
              marginBottom: 8,
            }}
          >
            PRO FEATURE
          </div>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 20,
              color: '#fff',
              fontWeight: 700,
              letterSpacing: '0.05em',
            }}
          >
            {featureName}
          </div>
        </div>

        {/* Score discount */}
        <div
          style={{
            background: 'rgba(0,255,65,0.06)',
            border: '1px solid rgba(0,255,65,0.2)',
            padding: '16px 20px',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 12,
              color: 'rgba(255,255,255,0.5)',
              marginBottom: 8,
              letterSpacing: '0.08em',
            }}
          >
            YOUR FM SCORE DISCOUNT
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 36,
                  color: '#00FF41',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                {user.fmScore}
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 10,
                  color: 'rgba(0,255,65,0.6)',
                  letterSpacing: '0.1em',
                }}
              >
                FM SCORE
              </div>
            </div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }}>→</div>
            <div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.4)',
                  textDecoration: 'line-through',
                  marginBottom: 2,
                }}
              >
                $20/mo
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 28,
                  color: '#fff',
                  fontWeight: 700,
                  lineHeight: 1,
                }}
              >
                ${price}
                <span style={{ fontSize: 14, fontWeight: 400 }}>/mo</span>
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 10,
                  color: '#00FF41',
                  letterSpacing: '0.08em',
                }}
              >
                {pct}% OFF · YOUR SCORE EARNED THIS
              </div>
            </div>
          </div>
        </div>

        <p
          style={{
            fontSize: 14,
            color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.6,
            marginBottom: 24,
          }}
        >
          Your FM Score of <strong style={{ color: '#00FF41' }}>{user.fmScore}</strong> qualifies
          you for a {pct}% discount. The higher your score, the less you pay. Keep building.
        </p>

        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={handleUpgrade}
            style={{
              flex: 1,
              padding: '12px 0',
              background: '#00FF41',
              color: '#000',
              fontFamily: 'monospace',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.1em',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            UPGRADE TO PRO
          </button>
          <button
            onClick={onClose}
            style={{
              padding: '12px 20px',
              background: 'transparent',
              color: 'rgba(255,255,255,0.4)',
              fontFamily: 'monospace',
              fontSize: 13,
              border: '1px solid rgba(255,255,255,0.15)',
              cursor: 'pointer',
            }}
          >
            LATER
          </button>
        </div>
      </div>
    </div>
  );
}
