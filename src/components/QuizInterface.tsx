import React, { useState } from 'react'
import { CheckCircle, XCircle, ArrowLeft, Trophy, RefreshCw } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

interface QuizInterfaceProps {
  quiz: any
  onBackToSummary: () => void
}

export const QuizInterface: React.FC<QuizInterfaceProps> = ({ 
  quiz, 
  onBackToSummary 
}) => {
  const { updateQuizAnswers } = useUser()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>(new Array(quiz.questions.length).fill(''))
  const [showResults, setShowResults] = useState(quiz.score !== null)

  const handleAnswerChange = (answer: string) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answer
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      submitQuiz()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const submitQuiz = () => {
    const score = calculateScore()
    updateQuizAnswers(quiz.quizId, answers, score)
    setShowResults(true)
  }

  const calculateScore = () => {
    let correct = 0
    quiz.questions.forEach((question: any, index: number) => {
      if (answers[index]?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()) {
        correct++
      }
    })
    return Math.round((correct / quiz.questions.length) * 100)
  }

  const resetQuiz = () => {
    setAnswers(new Array(quiz.questions.length).fill(''))
    setCurrentQuestion(0)
    setShowResults(false)
    updateQuizAnswers(quiz.quizId, [], null)
  }

  if (showResults) {
    const score = quiz.score || calculateScore()
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={onBackToSummary}
            className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Summary</span>
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 p-6 text-center">
          <Trophy className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
          <p className="text-3xl font-bold text-accent mb-4">{score}%</p>
          <p className="text-white/80 mb-6">
            You got {Math.round((score / 100) * quiz.questions.length)} out of {quiz.questions.length} questions correct
          </p>
          
          <div className="space-y-4">
            {quiz.questions.map((question: any, index: number) => {
              const userAnswer = quiz.userAnswers?.[index] || answers[index]
              const isCorrect = userAnswer?.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim()
              
              return (
                <div key={question.id} className="bg-white/5 rounded-lg p-4 text-left">
                  <div className="flex items-start space-x-2 mb-2">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="text-white font-medium">{question.question}</p>
                      <p className="text-sm text-white/60 mt-1">
                        Your answer: {userAnswer || 'No answer'}
                      </p>
                      {!isCorrect && (
                        <p className="text-sm text-green-400 mt-1">
                          Correct answer: {question.correctAnswer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            onClick={resetQuiz}
            className="mt-6 bg-white text-purple-600 font-semibold py-3 px-6 rounded-lg hover:bg-white/90 transition-colors flex items-center space-x-2 mx-auto"
          >
            <RefreshCw className="h-5 w-5" />
            <span>Retake Quiz</span>
          </button>
        </div>
      </div>
    )
  }

  const question = quiz.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToSummary}
          className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Summary</span>
        </button>
        <div className="text-white/80 text-sm">
          Question {currentQuestion + 1} of {quiz.questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/10 rounded-full h-2">
        <div 
          className="bg-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 p-6">
        <h3 className="text-xl font-bold text-white mb-6">{question.question}</h3>
        
        {question.type === 'multiple_choice' ? (
          <div className="space-y-3">
            {question.options?.map((option: string, index: number) => (
              <button
                key={index}
                onClick={() => handleAnswerChange(option)}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  answers[currentQuestion] === option
                    ? 'bg-accent/20 border-accent text-white'
                    : 'bg-white/5 border-white/20 text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <textarea
            value={answers[currentQuestion]}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full h-32 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-accent/30 resize-none"
          />
        )}

        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <button
            onClick={handleNext}
            disabled={!answers[currentQuestion]}
            className="px-6 py-2 bg-accent text-white font-semibold rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === quiz.questions.length - 1 ? 'Submit Quiz' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}