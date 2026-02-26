'use client'

import { useRef } from 'react'
import { WindowState } from './desktop-environment'
import { SlackApp } from './apps/slack-app'
import { IdeApp } from './apps/ide-app'
import { Minus, Maximize2, X } from 'lucide-react'
import { Button } from './ui/button'

interface WindowManagerProps {
  windows: WindowState[]
  onClose: (id: string) => void
  onMinimize: (id: string) => void
  onMaximize: (id: string) => void
  onFocus: (id: string) => void
  onUpdatePosition: (id: string, position: { x: number; y: number }) => void
}

export function WindowManager({
  windows,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onUpdatePosition,
}: WindowManagerProps) {
  return (
    <>
      {windows.map((window) => (
        <Window
          key={window.id}
          window={window}
          onClose={() => onClose(window.id)}
          onMinimize={() => onMinimize(window.id)}
          onMaximize={() => onMaximize(window.id)}
          onFocus={() => onFocus(window.id)}
          onUpdatePosition={(pos) => onUpdatePosition(window.id, pos)}
        />
      ))}
    </>
  )
}

interface WindowProps {
  window: WindowState
  onClose: () => void
  onMinimize: () => void
  onMaximize: () => void
  onFocus: () => void
  onUpdatePosition: (position: { x: number; y: number }) => void
}

function Window({
  window,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onUpdatePosition,
}: WindowProps) {
  const isDragging = useRef(false)
  const dragOffset = useRef({ x: 0, y: 0 })
  const isResizing = useRef(false)
  const resizeDirection = useRef('')
  const resizeStart = useRef({ x: 0, y: 0, width: 0, height: 0 })

  if (window.isMinimized) return null

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-controls')) return
    isDragging.current = true
    dragOffset.current = {
      x: e.clientX - window.position.x,
      y: e.clientY - window.position.y,
    }
    onFocus()
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return
    onUpdatePosition({
      x: e.clientX - dragOffset.current.x,
      y: e.clientY - dragOffset.current.y,
    })
  }

  const handleMouseUp = () => {
    isDragging.current = false
  }

  const handleResizeStart = (e: React.MouseEvent, direction: string) => {
    e.stopPropagation()
    isResizing.current = true
    resizeDirection.current = direction
    resizeStart.current = {
      x: e.clientX,
      y: e.clientY,
      width: typeof window.size.width === 'string' ? 800 : window.size.width,
      height: typeof window.size.height === 'string' ? 600 : window.size.height,
    }
    onFocus()
  }

  const handleResizeMove = (e: MouseEvent) => {
    if (!isResizing.current) return

    const deltaX = e.clientX - resizeStart.current.x
    const deltaY = e.clientY - resizeStart.current.y
    const direction = resizeDirection.current

    let newWidth = resizeStart.current.width
    let newHeight = resizeStart.current.height
    let newX = window.position.x
    let newY = window.position.y

    if (direction.includes('e')) newWidth += deltaX
    if (direction.includes('s')) newHeight += deltaY
    if (direction.includes('w')) {
      newWidth -= deltaX
      newX += deltaX
    }
    if (direction.includes('n')) {
      newHeight -= deltaY
      newY += deltaY
    }

    newWidth = Math.max(400, newWidth)
    newHeight = Math.max(300, newHeight)

    if (direction.includes('w') || direction.includes('n')) {
      onUpdatePosition({ x: newX, y: newY })
    }

    window.size.width = newWidth
    window.size.height = newHeight
  }

  const handleResizeEnd = () => {
    isResizing.current = false
  }

  if (isDragging.current) {
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  } else {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  if (isResizing.current) {
    document.addEventListener('mousemove', handleResizeMove)
    document.addEventListener('mouseup', handleResizeEnd)
  } else {
    document.removeEventListener('mousemove', handleResizeMove)
    document.removeEventListener('mouseup', handleResizeEnd)
  }

  const style = window.isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100% - 100px)',
      }
    : {
        top: window.position.y,
        left: window.position.x,
        width: window.size.width,
        height: window.size.height,
      }

  return (
    <div
      className="absolute rounded-xl border border-white/10 bg-[#1a1a1a] shadow-2xl"
      style={{ ...style, zIndex: window.zIndex }}
      onClick={onFocus}
    >
      <div
        className="group flex h-12 items-center justify-between rounded-t-xl border-b border-white/10 bg-[#0f0f0f] px-4"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2">
          <button
            className="window-controls flex h-3 w-3 items-center justify-center rounded-full bg-red-500 transition-colors hover:bg-red-600"
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
            title="Close"
          >
            <X className="h-2 w-2 text-red-900 opacity-0 group-hover:opacity-100" />
          </button>
          <button
            className="window-controls flex h-3 w-3 items-center justify-center rounded-full bg-yellow-500 transition-colors hover:bg-yellow-600"
            onClick={(e) => {
              e.stopPropagation()
              onMinimize()
            }}
            title="Minimize"
          >
            <Minus className="h-2 w-2 text-yellow-900 opacity-0 group-hover:opacity-100" />
          </button>
          <button
            className="window-controls flex h-3 w-3 items-center justify-center rounded-full bg-green-500 transition-colors hover:bg-green-600"
            onClick={(e) => {
              e.stopPropagation()
              onMaximize()
            }}
            title="Maximize"
          >
            <Maximize2 className="h-2 w-2 text-green-900 opacity-0 group-hover:opacity-100" />
          </button>
          <span className="ml-2 text-sm font-medium text-white">
            {window.title}
          </span>
        </div>
      </div>

      <div className="h-[calc(100%-3rem)] overflow-hidden rounded-b-xl">
        {window.app === 'slack' ? <SlackApp /> : <IdeApp />}
      </div>

      {!window.isMaximized && (
        <>
          <div
            className="absolute -bottom-1 -right-1 h-4 w-4 cursor-se-resize"
            onMouseDown={(e) => handleResizeStart(e, 'se')}
          />
          <div
            className="absolute -bottom-1 -left-1 h-4 w-4 cursor-sw-resize"
            onMouseDown={(e) => handleResizeStart(e, 'sw')}
          />
          <div
            className="absolute -top-1 -right-1 h-4 w-4 cursor-ne-resize"
            onMouseDown={(e) => handleResizeStart(e, 'ne')}
          />
          <div
            className="absolute -top-1 -left-1 h-4 w-4 cursor-nw-resize"
            onMouseDown={(e) => handleResizeStart(e, 'nw')}
          />

          <div
            className="absolute -right-1 top-0 h-full w-2 cursor-e-resize"
            onMouseDown={(e) => handleResizeStart(e, 'e')}
          />
          <div
            className="absolute -left-1 top-0 h-full w-2 cursor-w-resize"
            onMouseDown={(e) => handleResizeStart(e, 'w')}
          />
          <div
            className="absolute -bottom-1 left-0 h-2 w-full cursor-s-resize"
            onMouseDown={(e) => handleResizeStart(e, 's')}
          />
          <div
            className="absolute -top-1 left-0 h-2 w-full cursor-n-resize"
            onMouseDown={(e) => handleResizeStart(e, 'n')}
          />
        </>
      )}
    </div>
  )
}
