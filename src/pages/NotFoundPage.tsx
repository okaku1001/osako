import { Link } from 'react-router-dom'
import { GlassButton } from '@/components/liquid-glass'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-20 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">404</h1>
      <GlassButton material="tinted" className="bg-ink text-white" asChild>
        <Link to="/">Home</Link>
      </GlassButton>
    </div>
  )
}
