import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Manual from '@/components/Manual';
import { MANUAL, manualPage } from '@/lib/manual';

export const dynamicParams = false;
export function generateStaticParams() { return MANUAL.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = manualPage((await params).slug);
  return p ? { title: `${p.title} · Manual`, description: p.lede } : {};
}

export default async function ManualSlug({ params }: { params: Promise<{ slug: string }> }) {
  const p = manualPage((await params).slug);
  if (!p) notFound();
  return <Manual page={p} />;
}
