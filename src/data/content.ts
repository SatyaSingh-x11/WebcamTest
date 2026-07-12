import { Camera, Gauge, Lock, MonitorSmartphone, ScanEye, ShieldCheck } from 'lucide-react';
export const features = [
  {
    icon: Camera,
    title: 'Instant preview',
    description:
      'Open a live local camera preview with camera switching, mirroring, and fullscreen.',
  },
  {
    icon: Gauge,
    title: 'Real diagnostics',
    description: 'See resolution, frame rate, permission status, facing mode, and browser support.',
  },
  {
    icon: Lock,
    title: 'Private by design',
    description:
      'Your video never leaves the browser. We do not upload, store, or analyze camera frames.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Mobile-first',
    description:
      'Designed for phones, tablets, laptops, external cameras, and every modern browser.',
  },
  {
    icon: ScanEye,
    title: 'Screenshot capture',
    description:
      'Capture a still frame locally for quick verification without sending it to a server.',
  },
  {
    icon: ShieldCheck,
    title: 'Accessible UI',
    description:
      'Keyboard-friendly controls, semantic markup, strong contrast, and reduced-motion support.',
  },
];
export const faqs = [
  [
    'Is my webcam video uploaded?',
    'No. WebcamTest uses the browser MediaDevices API and keeps processing on your device.',
  ],
  [
    'Why do I need to grant permission?',
    'Browsers require explicit permission before a website can access a camera preview.',
  ],
  [
    'Can I test external cameras?',
    'Yes. Connect the camera, grant permission, then select it from the camera switcher.',
  ],
  [
    'Does this work on phones?',
    'Yes. The interface is mobile-first and supports front and rear cameras where available.',
  ],
];
export const roadmap = [
  'Microphone Test',
  'Speaker Test',
  'Keyboard Test',
  'Mouse Test',
  'Screen Test',
  'Dead Pixel Test',
  'Internet Speed Test',
  'Browser Information',
  'Device Information',
  'Battery Test',
  'Motion Sensor Test',
];
