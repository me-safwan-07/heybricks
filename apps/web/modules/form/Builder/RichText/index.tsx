// import { HiddenField, Variable } from '@heyform-inc/shared-types-enums'
import debounce from 'lodash/debounce'
import type { ClipboardEvent, FC, RefObject } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  insertClipboardHTML,
} from './utils'
import { cn } from '@/lib/cn'
// import { htmlUtils } from '@heyform-inc/answer-utils'
// import { helper } from '@/lib/utils/helper'

// import { FormFieldType } from '@/types'

import { FloatingToolbar } from './FloatingToolbar'
import helper from '@/lib/utils/helper'

interface RichTextProps {
    className: string
  innerRef: RefObject<HTMLDivElement>
  placeholder?: string
  onChange?: (value: string) => void
}

const RICH_TEXT_TOOLBAR_SELECTOR = '[data-rich-text-toolbar="true"]'

export const RichText: FC<RichTextProps> = ({
  className,
  innerRef,
  placeholder,
  onChange,
  ...restProps
}) => {
  const [isCompositing, setIsCompositing] = useState(false)
  const [isToolbarOpen, setIsToolbarOpen] = useState(false)
  const [toolbarRange, setToolbarRange] = useState<Range>()

  const handleUpdateCallback = useMemo(
    () =>
      debounce(() => {
        onChange?.(innerRef.current!.innerHTML)
      }, 300),
    []
  )

  function handleComposition(event: any) {
    switch (event.type) {
      case 'compositionstart':
        setIsCompositing(true)
        break

      case 'compositionend':
        setIsCompositing(false)
        handleUpdateCallback()
        break
    }
  }

  function handlePaste(event: ClipboardEvent) {
    event.preventDefault()

    if (!isToolbarOpen) {
      insertClipboardHTML(event)
      handleUpdateCallback()
    }
  }

  function hideToolbar() {
    setIsToolbarOpen(false)
    setToolbarRange(undefined)
  }

  function handleToolbarSelectionChange() {
    const activeElement = document.activeElement

    if (activeElement instanceof HTMLElement && activeElement.closest(RICH_TEXT_TOOLBAR_SELECTOR)) {
      return
    }

    const sel = window.getSelection()

    if (!sel || sel.rangeCount < 1) {
      hideToolbar()
      return
    }

    const root = innerRef.current

    // Only show toolbar for non-collapsed selections fully inside this rich-text node.
    if (!root || !root.contains(sel.anchorNode) || !root.contains(sel.focusNode)) {
      hideToolbar()
      return
    }

    const text = sel.toString().replace(/\u200b/g, '')

    if (!sel.isCollapsed && helper.isValid(text)) {
      setToolbarRange(sel.getRangeAt(0).cloneRange())
      setIsToolbarOpen(true)
    } else {
      hideToolbar()
    }
  }

  function handleInput() {
    if (isCompositing) {
      return
    }

    if (isToolbarOpen) {
      if (helper.isEmpty(innerRef.current!.innerHTML)) {
        hideToolbar()
      }
    }

    handleUpdateCallback()
  }

  const handleCompositionCallback = useCallback(handleComposition, [])
  const handleInputCallback = useCallback(handleInput, [
    isCompositing,
    isToolbarOpen
  ])
  const handlePasteCallback = useCallback(handlePaste, [isToolbarOpen])
  const handleToolbarSelectionChangeCallback = useCallback(handleToolbarSelectionChange, [innerRef])
  const hideToolbarCallback = useCallback(hideToolbar, [])

  useEffect(() => {
    function handleSelectionChange() {
      handleToolbarSelectionChangeCallback()
    }

    document.addEventListener('selectionchange', handleSelectionChange)
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange)
    }
  }, [handleToolbarSelectionChangeCallback])

  return (
    <>
      <div
        ref={innerRef}
        className={cn('rich-text', className)}
        data-placeholder={placeholder}
        contentEditable={true}
        suppressContentEditableWarning={true}
        tabIndex={0}
        onCompositionStart={handleCompositionCallback}
        onCompositionEnd={handleCompositionCallback}
        onKeyUp={handleToolbarSelectionChangeCallback}
        onInput={handleInputCallback}
        onPaste={handlePasteCallback}
        onMouseUp={handleToolbarSelectionChangeCallback}
        {...restProps}
      />


      <FloatingToolbar
        visible={isToolbarOpen}
        range={toolbarRange}
        onClose={hideToolbarCallback}
        onChange={console.log}
      />
    </>
  )
}
