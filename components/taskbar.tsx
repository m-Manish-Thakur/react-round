'use client'

import { MessageSquare, Code, Terminal } from 'lucide-react'
import { AppType, WindowState } from './desktop-environment'
import { Button } from './ui/button'

interface TaskbarProps {
  windows: WindowState[]
  onOpenApp: (app: AppType) => void
  onRestoreWindow: (id: string) => void
  onToggleChat: () => void
  isChatOpen: boolean
}

export function Taskbar({
  windows,
  onOpenApp,
  onRestoreWindow,
  onToggleChat,
  isChatOpen,
}: TaskbarProps) {
  const apps = [
    { id: 'slack' as AppType, icon: MessageSquare, label: 'Team Chat' },
    { id: 'ide' as AppType, icon: Code, label: 'Code Editor' },
  ]

  const now = new Date()
  const timeString = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
  const dateString = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })

  return (
    <div className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/10 bg-black/40 px-3 py-2 backdrop-blur-xl">
      {/* App Icons */}
      {apps.map((app) => {
        const isActive = windows.some((w) => w.app === app.id && !w.isMinimized)
        const minimizedWindow = windows.find(
          (w) => w.app === app.id && w.isMinimized
        )

        return (
          <Button
            key={app.id}
            variant="ghost"
            size="icon"
            className="relative h-12 w-12 rounded-xl transition-all hover:scale-110 hover:bg-white/10"
            onClick={() => {
              if (minimizedWindow) {
                onRestoreWindow(minimizedWindow.id)
              } else {
                onOpenApp(app.id)
              }
            }}
            title={app.label}
          >
            <app.icon className="h-6 w-6 text-white" />
            {isActive && (
              <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-blue-500" />
            )}
          </Button>
        )
      })}

      {/* Divider */}
      <div className="mx-1 h-8 w-px bg-white/20" />

      {/* AI Chat Toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="relative h-12 w-12 rounded-xl transition-all hover:scale-110 hover:bg-white/10"
        onClick={onToggleChat}
        title="AI Assistant"
      >
        <Terminal className="h-6 w-6 text-white" />
        {isChatOpen && (
          <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-blue-500" />
        )}
      </Button>

      {/* Divider */}
      <div className="mx-1 h-8 w-px bg-white/20" />

      {/* Clock */}
      <div className="flex flex-col items-center px-2 text-white">
        <div className="text-xs font-medium leading-tight">{timeString}</div>
        <div className="text-[10px] leading-tight text-white/60">{dateString}</div>
      </div>
    </div>
  )
}
