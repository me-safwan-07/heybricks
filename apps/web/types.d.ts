import type { HTMLAttributes } from 'react'

declare global {
  type Any = any
  type AnyMap<K extends PropertyKey = string, V = any> = Record<K, V>
  type ComponentProps = HTMLAttributes<HTMLElement>
}

export {}
