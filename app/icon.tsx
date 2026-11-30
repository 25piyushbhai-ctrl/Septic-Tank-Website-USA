import { ImageResponse } from 'next/og';
import clientConfig from '@/src/config/clientConfig';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

function getInitials(name: string): string {
  const words = name
    .replace(/&/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/[^A-Za-z0-9]/g, ''))
    .filter(Boolean);
  if (words.length === 0) return 'SP';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export default function Icon() {
  const initials = getInitials(clientConfig.companyName);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0F172A',
          borderRadius: '7px',
          border: '2px solid #0284C7',
          color: '#FFFFFF',
          fontSize: '15px',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          fontFamily: 'sans-serif',
        }}
      >
        {initials}
      </div>
    ),
    { ...size }
  );
}
