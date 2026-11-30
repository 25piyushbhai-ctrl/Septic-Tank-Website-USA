import { ImageResponse } from 'next/og';
import clientConfig from '@/src/config/clientConfig';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = `${clientConfig.companyName} — 24/7 Septic Pumping & Repair in ${clientConfig.city}`;

export default function OpenGraphImage() {
  const subtitle = `Serving ${clientConfig.city} & ${clientConfig.county} with upfront flat-rate pricing and clean-yard workmanship.`;
  const licenseLabel = `Licensed & Insured in ${clientConfig.state}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #0C4A6E 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <div
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '9999px',
                background: '#38BDF8',
                display: 'flex',
              }}
            />
            <span
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: '#7DD3FC',
                letterSpacing: '0.02em',
              }}
            >
              {'24/7 Septic Pumping & Emergency Repair'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: '10px',
              background: '#EA580C',
              color: '#FFFFFF',
              fontSize: '22px',
              fontWeight: 700,
            }}
          >
            {clientConfig.phoneNumber}
          </div>
        </div>

        {/* Main title block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '960px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '64px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
            }}
          >
            {clientConfig.companyName}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '30px',
              fontWeight: 500,
              color: '#CBD5E1',
              lineHeight: 1.35,
            }}
          >
            {subtitle}
          </div>
        </div>

        {/* Footer metadata strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.25)',
            paddingTop: '28px',
            fontSize: '22px',
            color: '#94A3B8',
          }}
        >
          <span>{licenseLabel}</span>
          <span style={{ color: '#38BDF8', fontWeight: 700 }}>
            {clientConfig.emergencyHours}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
