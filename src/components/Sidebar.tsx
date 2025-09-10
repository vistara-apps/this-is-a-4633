import React from 'react'
import { X, FileText, Brain, TrendingUp, Settings } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { summaries, setCurrentSummary, setCurrentQuiz } = useUser()

  const handleSummaryClick = (summary: any) => {
    setCurrentSummary(summary)
    setCurrentQuiz(null)
    onClose()
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50 w-80 
        bg-white/10 backdrop-blur-lg border-r border-white/20
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:block
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar header */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <h2 className="text-lg font-semibold text-white">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-white hover:bg-white/10 lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            <div className="space-y-1">
              <div className="flex items-center space-x-3 px-3 py-2 text-white">
                <Brain className="h-5 w-5" />
                <span className="font-medium">AI Tools</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md cursor-pointer">
                <FileText className="h-5 w-5" />
                <span>Summaries</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md cursor-pointer">
                <TrendingUp className="h-5 w-5" />
                <span>Progress</span>
              </div>
              <div className="flex items-center space-x-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md cursor-pointer">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </div>
            </div>

            {/* Recent Summaries */}
            {summaries.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider mb-3">
                  Recent Summaries
                </h3>
                <div className="space-y-1">
                  {summaries.slice(0, 5).map((summary) => (
                    <button
                      key={summary.summaryId}
                      onClick={() => handleSummaryClick(summary)}
                      className="w-full text-left px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors"
                    >
                      <div className="truncate">{summary.title}</div>
                      <div className="text-xs text-white/60 mt-1">
                        {summary.generatedAt.toLocaleDateString()}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </div>
      </div>
    </>
  )
}