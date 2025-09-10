import React from 'react'
import { FileText, Clock, ExternalLink, Zap, ArrowLeft } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { generateQuiz } from '../services/openai'

interface SummaryDisplayProps {
  summary: any
  onBackToSummarize: () => void
}

export const SummaryDisplay: React.FC<SummaryDisplayProps> = ({ 
  summary, 
  onBackToSummarize 
}) => {
  const { addQuiz } = useUser()
  const [isGeneratingQuiz, setIsGeneratingQuiz] = React.useState(false)

  const handleGenerateQuiz = async () => {
    setIsGeneratingQuiz(true)
    try {
      const questions = await generateQuiz(summary.content)
      
      addQuiz({
        summaryId: summary.summaryId,
        questions,
        userAnswers: [],
        score: null,
        completedAt: null
      })
    } catch (error) {
      console.error('Quiz generation failed:', error)
      alert('Failed to generate quiz. Please try again.')
    } finally {
      setIsGeneratingQuiz(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToSummarize}
          className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Summarize</span>
        </button>
      </div>

      {/* Summary Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <FileText className="h-6 w-6 text-white" />
            <h2 className="text-xl font-bold text-white">{summary.title}</h2>
          </div>
          <div className="flex items-center space-x-2 text-white/60 text-sm">
            <Clock className="h-4 w-4" />
            <span>{summary.generatedAt.toLocaleDateString()}</span>
          </div>
        </div>

        {summary.originalUrl && (
          <div className="mb-4">
            <a
              href={summary.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-accent hover:text-accent/80 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="text-sm">{summary.originalUrl}</span>
            </a>
          </div>
        )}

        <div className="prose prose-invert max-w-none">
          <div className="text-white/90 leading-relaxed whitespace-pre-wrap">
            {summary.content}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/20">
          <button
            onClick={handleGenerateQuiz}
            disabled={isGeneratingQuiz}
            className="bg-accent text-white font-semibold py-3 px-6 rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            {isGeneratingQuiz ? (
              <>
                <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating Quiz...</span>
              </>
            ) : (
              <>
                <Zap className="h-5 w-5" />
                <span>Generate Quiz</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}