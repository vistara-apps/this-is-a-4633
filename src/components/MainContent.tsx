import React, { useState } from 'react'
import { SummarizationPanel } from './SummarizationPanel'
import { SummaryDisplay } from './SummaryDisplay'
import { QuizInterface } from './QuizInterface'
import { useUser } from '../contexts/UserContext'

export const MainContent: React.FC = () => {
  const { currentSummary, currentQuiz } = useUser()
  const [activeView, setActiveView] = useState<'summarize' | 'summary' | 'quiz'>('summarize')

  React.useEffect(() => {
    if (currentQuiz) {
      setActiveView('quiz')
    } else if (currentSummary) {
      setActiveView('summary')
    } else {
      setActiveView('summarize')
    }
  }, [currentSummary, currentQuiz])

  return (
    <main className="flex-1 p-4 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {activeView === 'summarize' && <SummarizationPanel />}
        {activeView === 'summary' && currentSummary && (
          <SummaryDisplay 
            summary={currentSummary}
            onBackToSummarize={() => setActiveView('summarize')}
          />
        )}
        {activeView === 'quiz' && currentQuiz && (
          <QuizInterface 
            quiz={currentQuiz}
            onBackToSummary={() => setActiveView('summary')}
          />
        )}
      </div>
    </main>
  )
}