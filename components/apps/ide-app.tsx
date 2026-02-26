'use client'

import { useState } from 'react'
import { File, Folder, ChevronRight, ChevronDown, Play } from 'lucide-react'
import { Button } from '../ui/button'
import { ScrollArea } from '../ui/scroll-area'
import Editor from '@monaco-editor/react'

interface FileNode {
  name: string
  type: 'file' | 'folder'
  children?: FileNode[]
}

export function IdeApp() {
  const [selectedFile, setSelectedFile] = useState('app.tsx')
  const [expandedFolders, setExpandedFolders] = useState<string[]>(['src'])
  const [code, setCode] = useState(`import React from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <h1>Welcome to the Digital Work Environment</h1>
        <p>This is a demo IDE application.</p>
      </main>
      <Footer />
    </div>
  )
}

export default App`)

  const fileTree: FileNode[] = [
    {
      name: 'src',
      type: 'folder',
      children: [
        { name: 'app.tsx', type: 'file' },
        { name: 'index.tsx', type: 'file' },
        {
          name: 'components',
          type: 'folder',
          children: [
            { name: 'Header.tsx', type: 'file' },
            { name: 'Footer.tsx', type: 'file' },
          ],
        },
        { name: 'utils.ts', type: 'file' },
      ],
    },
    { name: 'package.json', type: 'file' },
    { name: 'tsconfig.json', type: 'file' },
  ]

  const toggleFolder = (folderName: string) => {
    setExpandedFolders((prev) =>
      prev.includes(folderName)
        ? prev.filter((f) => f !== folderName)
        : [...prev, folderName]
    )
  }

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map((node) => {
      const isExpanded = expandedFolders.includes(node.name)
      const isSelected = node.type === 'file' && selectedFile === node.name

      return (
        <div key={node.name}>
          <button
            onClick={() => {
              if (node.type === 'folder') {
                toggleFolder(node.name)
              } else {
                setSelectedFile(node.name)
              }
            }}
            className={`flex w-full items-center gap-1 px-2 py-1 text-sm transition-colors ${
              isSelected
                ? 'bg-blue-600/20 text-blue-400'
                : 'text-white/80 hover:bg-white/5'
            }`}
            style={{ paddingLeft: `${depth * 12 + 8}px` }}
          >
            {node.type === 'folder' ? (
              <>
                {isExpanded ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
                <Folder className="h-4 w-4" />
              </>
            ) : (
              <File className="ml-4 h-4 w-4" />
            )}
            <span>{node.name}</span>
          </button>
          {node.type === 'folder' &&
            isExpanded &&
            node.children &&
            renderFileTree(node.children, depth + 1)}
        </div>
      )
    })
  }

  return (
    <div className="flex h-full bg-[#0f0f0f]">
      {/* File Explorer */}
      <div className="w-60 border-r border-white/10 bg-[#1a1a1a]">
        <div className="flex h-10 items-center border-b border-white/10 px-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-white/60">
            Explorer
          </span>
        </div>
        <ScrollArea className="h-[calc(100%-2.5rem)]">
          <div className="p-2">{renderFileTree(fileTree)}</div>
        </ScrollArea>
      </div>

      {/* Editor Area */}
      <div className="flex flex-1 flex-col">
        {/* Tab Bar */}
        <div className="flex h-10 items-center border-b border-white/10 bg-[#1a1a1a] px-2">
          <div className="flex items-center gap-2 rounded-md bg-[#0f0f0f] px-3 py-1.5">
            <File className="h-3 w-3 text-blue-400" />
            <span className="text-xs text-white">{selectedFile}</span>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#1a1a1a] px-3 py-2">
          <Button
            size="sm"
            className="h-7 gap-1 bg-green-600 hover:bg-green-700"
          >
            <Play className="h-3 w-3" />
            Run
          </Button>
        </div>

        {/* Code Editor */}
        <div className="flex-1">
          <Editor
            height="100%"
            defaultLanguage="typescript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || '')}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              padding: { top: 16 },
              fontFamily: 'Geist Mono, monospace',
            }}
          />
        </div>
      </div>
    </div>
  )
}
