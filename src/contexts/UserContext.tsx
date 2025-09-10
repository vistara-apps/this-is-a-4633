import React, { createContext, useContext, useState, ReactNode } from 'react'

interface User {
  userId: string
  email: string
  subscriptionStatus: 'free' | 'premium'
  learningPreferences: string[]
}

interface Summary {
  summaryId: string
  originalUrl: string
  content: string
  title: string
  generatedAt: Date
}

interface Quiz {
  quizId: string
  summaryId: string
  questions: QuizQuestion[]
  userAnswers: string[]
  score: number | null
  completedAt: Date | null
}

interface QuizQuestion {
  id: string
  question: string
  type: 'multiple_choice' | 'short_answer'
  options?: string[]
  correctAnswer: string
}

interface UserContextType {
  user: User | null
  summaries: Summary[]
  quizzes: Quiz[]
  currentSummary: Summary | null
  currentQuiz: Quiz | null
  addSummary: (summary: Omit<Summary, 'summaryId' | 'generatedAt'>) => void
  addQuiz: (quiz: Omit<Quiz, 'quizId'>) => void
  setCurrentSummary: (summary: Summary | null) => void
  setCurrentQuiz: (quiz: Quiz | null) => void
  updateQuizAnswers: (quizId: string, answers: string[], score: number) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export const useUser = () => {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user] = useState<User>({
    userId: '1',
    email: 'student@example.com',
    subscriptionStatus: 'free',
    learningPreferences: ['Computer Science', 'Mathematics']
  })
  
  const [summaries, setSummaries] = useState<Summary[]>([])
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [currentSummary, setCurrentSummary] = useState<Summary | null>(null)
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null)

  const addSummary = (summaryData: Omit<Summary, 'summaryId' | 'generatedAt'>) => {
    const newSummary: Summary = {
      ...summaryData,
      summaryId: Date.now().toString(),
      generatedAt: new Date()
    }
    setSummaries(prev => [newSummary, ...prev])
    setCurrentSummary(newSummary)
  }

  const addQuiz = (quizData: Omit<Quiz, 'quizId'>) => {
    const newQuiz: Quiz = {
      ...quizData,
      quizId: Date.now().toString()
    }
    setQuizzes(prev => [newQuiz, ...prev])
    setCurrentQuiz(newQuiz)
  }

  const updateQuizAnswers = (quizId: string, answers: string[], score: number) => {
    setQuizzes(prev => prev.map(quiz => 
      quiz.quizId === quizId 
        ? { ...quiz, userAnswers: answers, score, completedAt: new Date() }
        : quiz
    ))
    
    if (currentQuiz?.quizId === quizId) {
      setCurrentQuiz(prev => prev ? { ...prev, userAnswers: answers, score, completedAt: new Date() } : null)
    }
  }

  return (
    <UserContext.Provider value={{
      user,
      summaries,
      quizzes,
      currentSummary,
      currentQuiz,
      addSummary,
      addQuiz,
      setCurrentSummary,
      setCurrentQuiz,
      updateQuizAnswers
    }}>
      {children}
    </UserContext.Provider>
  )
}