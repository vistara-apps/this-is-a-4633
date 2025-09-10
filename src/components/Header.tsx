import React from 'react'
import { Menu, Brain, User } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

interface HeaderProps {
  onMenuClick: () => void
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user } = useUser()

  return (
    <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <button
              onClick={onMenuClick}
              className="p-2 rounded-md text-white hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
            <div className="flex items-center ml-2 lg:ml-0">
              <Brain className="h-8 w-8 text-white mr-3" />
              <h1 className="text-xl font-bold text-white">StudyBuddy AI</h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:block">
              <span className="text-sm text-white/80">
                {user?.subscriptionStatus === 'premium' ? 'Premium' : 'Free Plan'}
              </span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 rounded-lg px-3 py-2">
              <User className="h-5 w-5 text-white" />
              <span className="text-sm text-white hidden sm:inline">
                {user?.email}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}