"use client"

import { useTranslation } from 'react-i18next'

import LeftIcon from '@/images/sidebar-floating-left.svg'
import RightIcon from '@/images/sidebar-floating-right.svg'
import { Button } from '@/modules/ui/components/button'

export default function SidebarToggle({
  side,
  expanded,
  onClick
}: {
  side: 'left' | 'right'
  expanded: boolean
  onClick: () => void
}) {
  const { t } = useTranslation()

  const icon = side === 'left' ? LeftIcon : RightIcon
  const label =
    side === 'left'
      ? t(`form.builder.sidebar.${expanded ? 'collapseQuestions' : 'expandQuestions'}`)
      : t(`form.builder.sidebar.${expanded ? 'hideSettings' : 'showSettings'}`)

  return (
    <Button.Link
      className={
        expanded
          ? 'aria-expanded:hover:bg-accent-light aria-expanded:bg-transparent'
          : 'bg-foreground/60 hover:bg-foreground/80 rounded-full backdrop-blur-md'
      }
      size="sm"
      iconOnly
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-expanded={expanded}
    >
      <span
        aria-hidden
        className="h-5 w-5 bg-current"
        style={{
          maskImage: `url("${icon.src}")`,
          WebkitMaskImage: `url("${icon.src}")`,
          maskPosition: 'center',
          maskRepeat: 'no-repeat',
          maskSize: 'contain',
          WebkitMaskPosition: 'center',
          WebkitMaskRepeat: 'no-repeat',
          WebkitMaskSize: 'contain'
        }}
      />
    </Button.Link>
  )
}
