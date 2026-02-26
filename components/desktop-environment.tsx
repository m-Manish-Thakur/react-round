'use client'

import { useState } from 'react'
import { Taskbar } from './taskbar'
import { AIChatSidebar } from './ai-chat-sidebar'
import { WindowManager } from './window-manager'

export type AppType = 'slack' | 'ide'

export interface WindowState {
  id: string
  app: AppType
  title: string
  isMinimized: boolean
  isMaximized: boolean
  position: { x: number; y: number }
  size: { width: number; height: number }
  zIndex: number
}

export function DesktopEnvironment() {
  const [windows, setWindows] = useState<WindowState[]>([])
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [nextZIndex, setNextZIndex] = useState(1)

  const openApp = (app: AppType) => {
    const existingWindow = windows.find((w) => w.app === app && !w.isMinimized)
    if (existingWindow) {
      focusWindow(existingWindow.id)
      return
    }

    const newWindow: WindowState = {
      id: `${app}-${Date.now()}`,
      app,
      title: app === 'slack' ? 'Team Chat' : 'Code Editor',
      isMinimized: false,
      isMaximized: false,
      position: { x: 100 + windows.length * 30, y: 80 + windows.length * 30 },
      size: { width: 900, height: 600 },
      zIndex: nextZIndex,
    }

    setWindows([...windows, newWindow])
    setNextZIndex(nextZIndex + 1)
  }

  const closeWindow = (id: string) => {
    setWindows(windows.filter((w) => w.id !== id))
  }

  const minimizeWindow = (id: string) => {
    setWindows(
      windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    )
  }

  const maximizeWindow = (id: string) => {
    setWindows(
      windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      )
    )
  }

  const focusWindow = (id: string) => {
    setWindows(
      windows.map((w) =>
        w.id === id
          ? { ...w, zIndex: nextZIndex, isMinimized: false }
          : w
      )
    )
    setNextZIndex(nextZIndex + 1)
  }

  const updateWindowPosition = (id: string, position: { x: number; y: number }) => {
    setWindows(
      windows.map((w) => (w.id === id ? { ...w, position } : w))
    )
  }

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0a0a0a]">
      {/* Desktop Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #1e3a8a 0%, transparent 50%)`,
        }}
      />

      {/* Window Manager */}
      <WindowManager
        windows={windows}
        onClose={closeWindow}
        onMinimize={minimizeWindow}
        onMaximize={maximizeWindow}
        onFocus={focusWindow}
        onUpdatePosition={updateWindowPosition}
      />

      {/* AI Chat Sidebar */}
      <AIChatSidebar isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />

      {/* Taskbar */}
      <Taskbar
        windows={windows}
        onOpenApp={openApp}
        onRestoreWindow={focusWindow}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        isChatOpen={isChatOpen}
      />
    </div>
  )
}
