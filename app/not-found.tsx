import type { Metadata } from 'next'
import { Brand } from '@/components/logo'
import { Pill } from '@/components/ui'
import { DOCS } from '@/lib/site'

export const metadata: Metadata = { title: 'Page not found: manydb' }

export default function NotFound() {
  return (
    <main className="glow grid min-h-svh place-items-center p-6 text-center">
      <div>
        <Brand size={72} className="mx-auto" />
        <h1 className="m-0 mt-8 text-[clamp(28px,3vw,42px)] font-medium tracking-[-.03em]">Page not found</h1>
        <p className="m-0 mt-3 text-ink-2">There is nothing at this address.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2"><Pill dark href="/">Back to manydb</Pill><Pill href={DOCS}>Docs</Pill></div>
      </div>
    </main>
  )
}
