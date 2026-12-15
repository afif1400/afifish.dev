import type { CSSProperties, ReactNode } from 'react'

// Staggers the fade-up of sibling sections (and accordion children) by `order` steps.
export function staggerStyle(order: number) {
  return { '--stagger': order } as CSSProperties
}

type SectionProps = {
  order: number
  title?: string
  children: ReactNode
}

export function Section({ order, title, children }: SectionProps) {
  return (
    <section className="fade-up" style={staggerStyle(order)}>
      {title && <h2 className="mb-4 font-medium text-fg">{title}</h2>}
      {children}
    </section>
  )
}
