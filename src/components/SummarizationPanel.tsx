import React, { useState } from 'react'
import { Brain, Link, Type, Loader2 } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { generateSummary } from '../services/openai'

export const SummarizationPanel: React.FC = () => {
  const [inputType, setInputType] = useState<'url' | 'text'>('text')
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const { addSummary } = useUser()

  const handleSummarize = async () => {
    if (!input.trim()) return
    
    setIsLoading(true)
    try {
      const summary = await generateSummary(input, inputType)
      
      addSummary({
        originalUrl: inputType === 'url' ? input : '',
        content: summary.content,
        title: summary.title
      })
      
      setInput('')
    } catch (error) {
      console.error('Summarization failed:', error)
      alert('Failed to generate summary. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 p-6">
      <div className="text-center mb-8">
        <Brain className="h-12 w-12 text-white mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-white mb-2">AI-Powered Summarization</h2>
        <p className="text-white/80">
          Transform lengthy content into concise, easy-to-understand summaries
        </p>
      </div>

      <div className="space-y-6">
        {/* Input Type Selector */}
        <div className="flex space-x-4">
          <button
            onClick={() => setInputType('text')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              inputType === 'text'
                ? 'bg-white text-purple-600 shadow-card'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Type className="h-5 w-5" />
            <span>Text Input</span>
          </button>
          <button
            onClick={() => setInputType('url')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              inputType === 'url'
                ? 'bg-white text-purple-600 shadow-card'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Link className="h-5 w-5" />
            <span>URL</span>
          </button>
        </div>

        {/* Input Area */}
        <div className="space-y-4">
          {inputType === 'text' ? (
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste your text content here to generate a summary..."
              className="w-full h-48 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none"
            />
          ) : (
            <input
              type="url"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter the URL of the webpage you want to summarize..."
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          )}
          
          <button
            onClick={handleSummarize}
            disabled={!input.trim() || isLoading}
            className="w-full bg-white text-purple-600 font-semibold py-3 px-6 rounded-lg hover:bg-white/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating Summary...</span>
              </>
            ) : (
              <>
                <Brain className="h-5 w-5" />
                <span>Generate Summary</span>
              </>
            )}
          </button>
        </div>

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm">✨ AI-Powered</div>
            <div className="text-white font-medium">Smart Analysis</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm">⚡ Fast</div>
            <div className="text-white font-medium">Instant Results</div>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <div className="text-white/80 text-sm">🎯 Accurate</div>
            <div className="text-white font-medium">Key Points</div>
          </div>
        </div>
      </div>
    </div>
  )
}