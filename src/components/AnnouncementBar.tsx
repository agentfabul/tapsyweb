import { Sparkles } from 'lucide-react'
import { ANNOUNCEMENT } from '../data/site'

export function AnnouncementBar() {
  return (
    <div className="ig-gradient relative z-50 px-4 py-2 text-center text-[13px] font-bold text-ink">
      <a href="#order" className="inline-flex min-h-6 items-center gap-1.5 underline-offset-2 hover:underline">
        <Sparkles size={14} aria-hidden="true" />
        <span>{ANNOUNCEMENT}</span>
      </a>
    </div>
  )
}
