'use client';

import { useState, useRef } from 'react';
import { useUser } from '@/contexts/UserContext';
import ProGateModal from '@/components/ProGateModal';
import FMScoreBadge from '@/components/FMScoreBadge';

const OFFENSE_TYPES = [
  { value: '', label: '— Select offense type —' },
  { value: 'Drug possession', label: 'Drug Possession' },
  { value: 'Drug distribution', label: 'Drug Distribution' },
  { value: 'Theft / Robbery', label: 'Theft / Robbery' },
  { value: 'Assault', label: 'Assault' },
  { value: 'Fraud / Financial', label: 'Fraud / Financial Crime' },
  { value: 'DUI / Traffic', label: 'DUI / Traffic Offense' },
  { value: 'Weapons charge', label: 'Weapons Charge' },
  { value: 'Other', label: 'Other' },
];

const TIME_SERVED = [
  { value: '', label: '— Select time served —' },
  { value: 'Less than 1 year', label: 'Less than 1 year' },
  { value: '1–2 years', label: '1–2 years' },
  { value: '2–5 years', label: '2–5 years' },
  { value: '5–10 years', label: '5–10 years' },
  { value: 'Over 10 years', label: 'Over 10 years' },
];

const INPUT_STYLE = {
  width: '100%',
  background: 'rgba(0,255,65,0.03)',
  border: '1px solid rgba(0,255,65,0.25)',
  color: '#fff',
  fontFamily: 'monospace',
  fontSize: 13,
  padding: '10px 14px',
  outline: 'none',
  appearance: 'none' as const,
};

export default function NarrativePage() {
  const { user } = useUser();
  const [showGate, setShowGate] = useState(false);
  const [offenseType, setOffenseType] = useState('');
  const [timeServed, setTimeServed] = useState('');
  const [contextStatement, setContextStatement] = useState('');
  const [loading, setLoading] = useState(false);
  const [letter, setLetter] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const letterRef = useRef<HTMLDivElement>(null);

  const isPro = user.subscription === 'pro';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPro) { setShowGate(true); return; }
    if (!offenseType || !timeServed || !contextStatement.trim()) return;

    setLoading(true);
    setError('');
    setLetter('');

    try {
      const res = await fetch('/api/record-kit/narrative', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          offense_type: offenseType,
          time_served: timeServed,
          context_statement: contextStatement,
          user_data: {
            name: user.name,
            fmScore: user.fmScore,
            sobrietyDays: user.sobrietyDays,
            employmentStatus: user.employmentStatus,
            coachName: user.coachName,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? 'Failed to generate. Try again.');
        return;
      }

      setLetter(data.letter_body);
    } catch {
      setError('Network error. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = async () => {
    if (!letterRef.current) return;
    try {
      const [{ jsPDF }, html2canvas] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);
      const canvas = await html2canvas.default(letterRef.current, {
        backgroundColor: '#000',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`fm-narrative-${user.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
    } catch (err) {
      console.error('PDF error:', err);
    }
  };

  return (
    <div>
      {showGate && (
        <ProGateModal featureName="NARRATIVE LETTER" onClose={() => setShowGate(false)} />
      )}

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
          {isPro ? 'PRO TIER · AI-POWERED' : '🔒 PRO TIER REQUIRED'}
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
          NARRATIVE LETTER
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.6 }}>
          AI-written first-person letter that puts a human story behind your record. Honest about
          the offense, clear about the growth. Give it anywhere your FM score alone isn&apos;t enough.
        </p>
      </div>

      {/* User context strip */}
      <div
        style={{
          background: 'rgba(0,255,65,0.04)',
          border: '1px solid rgba(0,255,65,0.2)',
          padding: '14px 18px',
          marginBottom: 28,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          flexWrap: 'wrap',
        }}
      >
        <FMScoreBadge score={user.fmScore} size="sm" />
        <div
          style={{
            display: 'flex',
            gap: 24,
            flexWrap: 'wrap',
            fontFamily: 'monospace',
            fontSize: 11,
          }}
        >
          {[
            { label: 'NAME', value: user.name },
            { label: 'SOBRIETY', value: `${user.sobrietyDays} days` },
            { label: 'EMPLOYMENT', value: user.employmentStatus },
            { label: 'COACH', value: user.coachName },
          ].map((item) => (
            <div key={item.label}>
              <div style={{ color: 'rgba(255,255,255,0.3)', marginBottom: 2 }}>{item.label}</div>
              <div style={{ color: '#00FF41' }}>{item.value}</div>
            </div>
          ))}
        </div>
        <div
          style={{
            marginLeft: 'auto',
            fontFamily: 'monospace',
            fontSize: 10,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.08em',
          }}
        >
          INJECTED INTO LETTER
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ maxWidth: 560 }}>
        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              display: 'block',
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.1em',
              marginBottom: 8,
            }}
          >
            OFFENSE TYPE
          </label>
          <select
            value={offenseType}
            onChange={(e) => setOffenseType(e.target.value)}
            required
            style={INPUT_STYLE}
          >
            {OFFENSE_TYPES.map((o) => (
              <option key={o.value} value={o.value} style={{ background: '#111' }}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 20 }}>
          <label
            style={{
              display: 'block',
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.1em',
              marginBottom: 8,
            }}
          >
            TIME SERVED
          </label>
          <select
            value={timeServed}
            onChange={(e) => setTimeServed(e.target.value)}
            required
            style={INPUT_STYLE}
          >
            {TIME_SERVED.map((t) => (
              <option key={t.value} value={t.value} style={{ background: '#111' }}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label
            style={{
              display: 'block',
              fontFamily: 'monospace',
              fontSize: 11,
              color: 'rgba(255,255,255,0.5)',
              letterSpacing: '0.1em',
              marginBottom: 8,
            }}
          >
            YOUR CONTEXT{' '}
            <span style={{ color: 'rgba(255,255,255,0.25)' }}>
              ({contextStatement.length}/500)
            </span>
          </label>
          <textarea
            value={contextStatement}
            onChange={(e) => setContextStatement(e.target.value.slice(0, 500))}
            required
            rows={5}
            placeholder="What do you want people to understand about who you were then and who you are now? Write it in your own words — this goes straight into the letter."
            style={{
              ...INPUT_STYLE,
              resize: 'vertical',
              lineHeight: 1.6,
            }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          onClick={() => !isPro && setShowGate(true)}
          style={{
            padding: '14px 32px',
            background: loading ? 'rgba(0,255,65,0.3)' : '#00FF41',
            color: '#000',
            fontFamily: 'monospace',
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: '0.12em',
            border: 'none',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {loading ? (
            <>
              <span style={{ display: 'inline-block' }}>⟳</span>
              WRITING YOUR LETTER...
            </>
          ) : isPro ? (
            'GENERATE NARRATIVE'
          ) : (
            '🔒 GENERATE NARRATIVE — PRO REQUIRED'
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div
          style={{
            marginTop: 20,
            padding: '12px 16px',
            border: '1px solid rgba(255,80,80,0.4)',
            background: 'rgba(255,80,80,0.05)',
            fontFamily: 'monospace',
            fontSize: 12,
            color: '#ff6b6b',
          }}
        >
          {error}
        </div>
      )}

      {/* Letter output */}
      {letter && (
        <div style={{ marginTop: 40 }}>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 11,
              color: '#00FF41',
              letterSpacing: '0.15em',
              marginBottom: 16,
            }}
          >
            ✓ LETTER GENERATED
          </div>

          <div
            ref={letterRef}
            style={{
              background: '#000',
              border: '1px solid rgba(0,255,65,0.25)',
              padding: 28,
              marginBottom: 16,
              lineHeight: 1.8,
              fontSize: 14,
              color: 'rgba(255,255,255,0.85)',
              whiteSpace: 'pre-wrap',
              maxWidth: 680,
            }}
          >
            {letter}
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              onClick={handleCopy}
              style={{
                padding: '10px 24px',
                background: '#00FF41',
                color: '#000',
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.1em',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              {copied ? '✓ COPIED' : '⎘ COPY LETTER'}
            </button>
            <button
              onClick={handleDownloadPDF}
              style={{
                padding: '10px 24px',
                background: 'transparent',
                color: '#00FF41',
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.1em',
                border: '1px solid rgba(0,255,65,0.4)',
                cursor: 'pointer',
              }}
            >
              ⬇ SAVE AS PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
