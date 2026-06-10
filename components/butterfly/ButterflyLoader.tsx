'use client';

import dynamic from 'next/dynamic';

const ButterflyScene = dynamic(
  () => import('./ButterflyScene'),
  { ssr: false }
);

export default function ButterflyLoader() {
  return <ButterflyScene />;
}
