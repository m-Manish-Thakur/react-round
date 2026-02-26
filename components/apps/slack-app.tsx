'use client'

import { useState } from 'react'
import { Hash, Lock, Send, Smile, Paperclip } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { ScrollArea } from '../ui/scroll-area'

interface Channel {
  id: string
  name: string
  isPrivate: boolean
}

interface Message {
  id: string
  user: string
  avatar: string
  content: string
  time: string
}

export function SlackApp() {
  const [selectedChannel, setSelectedChannel] = useState('general')
  const [messageInput, setMessageInput] = useState('')

  const channels: Channel[] = [
    { id: 'general', name: 'general', isPrivate: false },
    { id: 'random', name: 'random', isPrivate: false },
    { id: 'dev-team', name: 'dev-team', isPrivate: true },
    { id: 'design', name: 'design', isPrivate: false },
  ]

  const messages: Message[] = [
    {
      id: '1',
      user: 'Sarah Chen',
      avatar: '/diverse-woman-portrait.png',
      content: 'Hey team! Just pushed the new feature to staging.',
      time: '10:32 AM',
    },
    {
      id: '2',
      user: 'Alex Rivera',
      avatar: '/man.jpg',
      content: 'Great work! I\'ll test it out this afternoon.',
      time: '10:35 AM',
    },
    {
      id: '3',
      user: 'Jamie Park',
      avatar: '/diverse-group.png',
      content: 'The design looks fantastic. Nice job everyone!',
      time: '10:38 AM',
    },
  ]

  return (
    <div className="flex h-full bg-[#0f0f0f]">
      {/* Sidebar */}
      <div className="w-60 border-r border-white/10 bg-[#1a1a1a]">
        <div className="p-4">
          <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-white/60">
            Channels
          </h3>
          <div className="space-y-1">
            {channels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                  selectedChannel === channel.id
                    ? 'bg-blue-600 text-white'
                    : 'text-white/80 hover:bg-white/5'
                }`}
              >
                {channel.isPrivate ? (
                  <Lock className="h-4 w-4" />
                ) : (
                  <Hash className="h-4 w-4" />
                )}
                {channel.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        {/* Channel Header */}
        <div className="flex h-14 items-center border-b border-white/10 px-4">
          <Hash className="mr-2 h-5 w-5 text-white/60" />
          <h2 className="font-semibold text-white">{selectedChannel}</h2>
        </div>

        {/* Messages */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div key={message.id} className="flex gap-3">
                <img
                  src={message.avatar || "/placeholder.svg"}
                  alt={message.user}
                  className="h-10 w-10 rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-white">
                      {message.user}
                    </span>
                    <span className="text-xs text-white/40">{message.time}</span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">
                    {message.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Message Input */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            <Input
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Message #${selectedChannel}`}
              className="flex-1 border-0 bg-transparent p-0 text-white placeholder:text-white/40 focus-visible:ring-0"
            />
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <Smile className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              className="h-8 w-8 bg-blue-600 hover:bg-blue-700"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
