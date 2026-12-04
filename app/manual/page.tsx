import type { Metadata } from 'next';
import Manual from '@/components/Manual';
import { MANUAL } from '@/lib/manual';

export const metadata: Metadata = { title: 'Manual', description: 'How every part of Halodial works: the dials, shelf, capture, clipboard, control panel, Claude usage and more.' };

/** /manual/ opens on Getting started. */
export default function ManualHome() {
  return <Manual page={MANUAL[0]} />;
}
