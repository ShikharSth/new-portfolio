import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../lib/hooks'

type Props = {
  as?: ElementType
  k?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
  [key: string]: unknown
}

/** Fades + rises its content once it scrolls into view. `k` staggers siblings by 90ms. */
export default function Reveal({ as: Tag = 'div', k = 0, className = '', style, children, ...rest }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'in' : ''} ${className}`}
      style={{ '--k': k, ...style } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}
