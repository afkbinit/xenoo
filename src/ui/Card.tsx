import { ReactNode } from 'react'
export default function Card({ title, subtitle, right, children }: { title?: string, subtitle?: string, right?: ReactNode, children?: ReactNode }) {
  return (
    <div className="card p-5">
      {(title || subtitle || right) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <div className="text-xl font-semibold text-slate-800">{title}</div>}
            {subtitle && <div className="text-sm text-slate-500">{subtitle}</div>}
          </div>
          {right}
        </div>
      )}
      {children}
    </div>
  )
}
