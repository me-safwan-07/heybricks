import type { FC, HTMLAttributes } from 'react'

import { cn } from '@/lib/cn'
import helper from '@/lib/utils/helper'
import type { Layout as FormLayout } from '@heybricks/types/form'

interface LayoutProps extends HTMLAttributes<HTMLDivElement> {
  layout?: FormLayout
}

function filterStyle(brightness?: number) {
  if (!brightness) {
    return undefined
  }

  const value = 1 + brightness / 100

  if (value < 0) {
    return {
      filter: `brightness(${value})`
    }
  }

  return {
    filter: `contrast(${2 - value}) brightness(${value})`
  }
}

export const Layout: FC<LayoutProps> = ({ className, layout, ...restProps }) => {
  const mediaUrl = layout?.mediaUrl

  if (!helper.isURL(mediaUrl)) {
    return null
  }

  return (
    <div className={cn('heyform-layout', className)} {...restProps}>
      <img
        src={mediaUrl}
        alt=""
        style={filterStyle(layout?.brightness)}
      />
    </div>
  )
}
