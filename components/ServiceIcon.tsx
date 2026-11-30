import React from 'react';
import {
  AlertTriangle,
  Camera,
  ClipboardCheck,
  Droplets,
  Layers,
  Wrench,
} from 'lucide-react';
import type { ServiceId } from '@/lib/septicLogic';

export function ServiceIcon({
  id,
  className = 'h-5 w-5',
}: {
  id: ServiceId;
  className?: string;
}) {
  switch (id) {
    case 'septic-pumping':
      return <Droplets className={className} aria-hidden="true" />;
    case 'emergency-backup':
      return <AlertTriangle className={className} aria-hidden="true" />;
    case 'drain-field':
      return <Layers className={className} aria-hidden="true" />;
    case 'real-estate-inspection':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'grease-trap':
      return <Wrench className={className} aria-hidden="true" />;
    case 'camera-inspection':
      return <Camera className={className} aria-hidden="true" />;
  }
}
