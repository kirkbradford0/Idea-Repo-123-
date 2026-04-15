'use client';

interface FMScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function FMScoreBadge({ score, size = 'md' }: FMScoreBadgeProps) {
  const sizes = {
    sm: { outer: 48, inner: 38, scoreFont: 14, labelFont: 8 },
    md: { outer: 72, inner: 58, scoreFont: 22, labelFont: 9 },
    lg: { outer: 100, inner: 82, scoreFont: 30, labelFont: 10 },
  };
  const s = sizes[size];

  return (
    <div
      style={{
        width: s.outer,
        height: s.outer,
        borderRadius: '50%',
        border: '2px solid #00FF41',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,255,65,0.06)',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: s.inner,
          height: s.inner,
          borderRadius: '50%',
          border: '1px solid rgba(0,255,65,0.35)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: s.scoreFont,
            fontWeight: 700,
            color: '#00FF41',
            lineHeight: 1,
          }}
        >
          {score}
        </span>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: s.labelFont,
            color: 'rgba(0,255,65,0.7)',
            letterSpacing: '0.1em',
            lineHeight: 1,
          }}
        >
          FM
        </span>
      </div>
    </div>
  );
}
