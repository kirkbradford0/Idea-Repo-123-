'use client';

import { useRef, useState } from 'react';
import { useUser } from '@/contexts/UserContext';
import FMScoreBadge from '@/components/FMScoreBadge';

const DOMAIN_LABELS: Record<string, string> = {
  employment: 'EMPLOYMENT',
  housing: 'HOUSING',
  sobriety: 'SOBRIETY',
  education: 'EDUCATION',
  community: 'COMMUNITY',
  financial: 'FINANCIAL',
};

function ScoreMeter({ value, label }: { value: number; label: string }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: 4,
        }}
      >
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            color: 'rgba(255,255,255,0.5)',
            letterSpacing: '0.1em',
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            color: '#00FF41',
          }}
        >
          {value}
        </span>
      </div>
      <div
        style={{
          height: 4,
          background: 'rgba(0,255,65,0.1)',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            height: '100%',
            width: `${value}%`,
            background: '#00FF41',
          }}
        />
      </div>
    </div>
  );
}

export default function ProofPage() {
  const { user } = useUser();
  const proofRef = useRef<HTMLDivElement>(null);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const arrestFormatted = new Date(user.arrestDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleGeneratePDF = async () => {
    if (!proofRef.current) return;
    setGenerating(true);
    try {
      const [{ jsPDF }, html2canvas] = await Promise.all([
        import('jspdf'),
        import('html2canvas'),
      ]);

      const canvas = await html2canvas.default(proofRef.current, {
        backgroundColor: '#000000',
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`fm-proof-${user.name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
      setGenerated(true);
    } catch (err) {
      console.error('PDF generation failed:', err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: 'rgba(0,255,65,0.6)',
            letterSpacing: '0.15em',
            marginBottom: 6,
          }}
        >
          FREE TIER · UNLIMITED GENERATIONS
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
          PROOF OF PROGRESS
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.6 }}>
          A verified one-page summary of your reentry progress. Give it to employers, landlords,
          or anyone who only knows your past.
        </p>
      </div>

      {/* Proof document */}
      <div
        ref={proofRef}
        style={{
          background: '#000',
          border: '1px solid rgba(0,255,65,0.3)',
          padding: 32,
          marginBottom: 24,
          maxWidth: 680,
        }}
      >
        {/* Doc header */}
        <div
          style={{
            borderBottom: '1px solid rgba(0,255,65,0.2)',
            paddingBottom: 20,
            marginBottom: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 10,
                color: 'rgba(0,255,65,0.6)',
                letterSpacing: '0.2em',
                marginBottom: 6,
              }}
            >
              FELON&apos;S MELON · VERIFIED PROOF
            </div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 22,
                color: '#fff',
                fontWeight: 700,
                letterSpacing: '0.05em',
                marginBottom: 4,
              }}
            >
              {user.name}
            </div>
            <div
              style={{
                fontFamily: 'monospace',
                fontSize: 11,
                color: 'rgba(255,255,255,0.4)',
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
              }}
            >
              <span>ARREST DATE: {arrestFormatted}</span>
              <span>GENERATED: {today}</span>
              <span>COACH: {user.coachName}</span>
            </div>
          </div>
          <FMScoreBadge score={user.fmScore} size="lg" />
        </div>

        {/* Domain meters */}
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              fontFamily: 'monospace',
              fontSize: 10,
              color: 'rgba(0,255,65,0.5)',
              letterSpacing: '0.15em',
              marginBottom: 16,
            }}
          >
            DOMAIN SCORES
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '0 32px',
            }}
          >
            {Object.entries(user.domains).map(([key, value]) => (
              <ScoreMeter key={key} label={DOMAIN_LABELS[key]} value={value} />
            ))}
          </div>
        </div>

        {/* Status badges */}
        <div
          style={{
            borderTop: '1px solid rgba(0,255,65,0.1)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          {[
            { label: 'EMPLOYMENT', value: user.employmentStatus },
            { label: 'HOUSING', value: user.housingStatus },
            { label: 'SOBRIETY', value: `${user.sobrietyDays} days` },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                border: '1px solid rgba(0,255,65,0.25)',
                padding: '8px 14px',
                background: 'rgba(0,255,65,0.04)',
              }}
            >
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 9,
                  color: 'rgba(0,255,65,0.5)',
                  letterSpacing: '0.12em',
                  marginBottom: 3,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: 'monospace',
                  fontSize: 12,
                  color: '#fff',
                  fontWeight: 600,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: '1px solid rgba(0,255,65,0.1)',
            marginTop: 20,
            paddingTop: 14,
            fontFamily: 'monospace',
            fontSize: 9,
            color: 'rgba(255,255,255,0.25)',
            letterSpacing: '0.08em',
            lineHeight: 1.6,
          }}
        >
          This document was generated by Felon&apos;s Melon. Data is verified through the FM
          program and coach-attested. FM Score reflects verified progress across six life
          domains — not a prediction, a record.
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={handleGeneratePDF}
        disabled={generating}
        style={{
          padding: '14px 32px',
          background: generating ? 'rgba(0,255,65,0.3)' : '#00FF41',
          color: '#000',
          fontFamily: 'monospace',
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: '0.12em',
          border: 'none',
          cursor: generating ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        {generating ? (
          <>
            <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span>
            GENERATING PDF...
          </>
        ) : (
          '⬇ GENERATE PROOF'
        )}
      </button>

      {generated && (
        <div
          style={{
            marginTop: 12,
            fontFamily: 'monospace',
            fontSize: 12,
            color: '#00FF41',
          }}
        >
          ✓ PDF saved. Check your downloads folder.
        </div>
      )}
    </div>
  );
}
