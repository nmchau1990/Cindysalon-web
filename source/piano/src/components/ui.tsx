import type { ReactNode } from 'react'
import { useSyncExternalStore } from 'react'

export function Stars({ n, size = 18, max = 3 }: { n: number; size?: number; max?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n}/${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" fill={i < n ? '#ffb800' : '#e5e2f0'} /></svg>
      ))}
    </span>
  )
}

export function Card({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  const C = onClick ? 'button' : 'div'
  return <C type={onClick ? 'button' : undefined} onClick={onClick} className={`block w-full rounded-3xl bg-white p-4 text-left shadow-[0_2px_0_rgba(29,27,58,.06)] ring-1 ring-black/5 ${onClick ? 'transition active:scale-[.98] hover:ring-[#6d4aff]/40' : ''} ${className}`}>{children}</C>
}

export function Soon({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wide text-amber-700">{children}</span>
}

// ---------- router (hash) ----------
const sub = (f: () => void) => { window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f) }
export function useRoute(): string[] {
  const h = useSyncExternalStore(sub, () => location.hash, () => '')
  return h.replace(/^#\/?/, '').split('/').filter(Boolean)
}
export const go = (path: string) => { location.hash = '#/' + path.replace(/^\//, '') }
