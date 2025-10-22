import React, { useState, useEffect } from 'react'

const WritingQuiz = ({ vocabularies }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [isChecking, setIsChecking] = useState(false)
  const [isReverse, setIsReverse] = useState(false) // false: EN -> VI, true: VI -> EN
  const [showHint, setShowHint] = useState(false)

  const generateQuestions = () => {
    // Sử dụng tất cả từ vựng hợp lệ
    const validVocabularies = vocabularies
      .filter(vocab => vocab.word && vocab.meaning && vocab.word.trim() && vocab.meaning.trim())
      .sort(() => Math.random() - 0.5)
    
    return validVocabularies.map(vocab => ({
      ...vocab,
      id: Date.now() + Math.random()
    }))
  }

  const startQuiz = () => {
    const newQuestions = generateQuestions()
    
    if (newQuestions.length === 0) {
      alert('Không có từ vựng hợp lệ để bắt đầu quiz!')
      return
    }
    
    setQuestions(newQuestions)
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setUserAnswer('')
    setIsChecking(false)
    setShowHint(false)
  }

  const checkAnswer = () => {
    if (!userAnswer.trim()) return

    setIsChecking(true)
    const currentQ = questions[currentQuestion]
    const correctAnswer = isReverse ? currentQ.word : currentQ.meaning
    const normalizedUserAnswer = userAnswer.trim().toLowerCase()
    const normalizedCorrectAnswer = correctAnswer.toLowerCase()

    // Kiểm tra đáp án (cho phép sai sót nhỏ)
    const isCorrect = normalizedUserAnswer === normalizedCorrectAnswer
    
    if (isCorrect) {
      setScore(score + 1)
    }

    setTimeout(() => {
      setIsChecking(false)
      setUserAnswer('')
      setShowHint(false)
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
      } else {
        setShowResult(true)
      }
    }, 1500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && userAnswer.trim()) {
      checkAnswer()
    }
  }

  const resetQuiz = () => {
    setQuizStarted(false)
    setQuestions([])
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setUserAnswer('')
    setIsChecking(false)
    setShowHint(false)
  }

  const toggleMode = () => {
    setIsReverse(!isReverse)
    setUserAnswer('')
    setShowHint(false)
  }

  const getHint = () => {
    if (!questions[currentQuestion]) return ''
    const word = questions[currentQuestion].word
    return word.substring(0, Math.ceil(word.length / 2)) + '...'
  }

  // Tự động focus vào input khi chuyển câu
  useEffect(() => {
    if (quizStarted && !showResult) {
      const input = document.querySelector('input[type="text"]')
      if (input) input.focus()
    }
  }, [currentQuestion, quizStarted, showResult])

  const validVocabCount = vocabularies.filter(vocab => 
    vocab.word && vocab.meaning && vocab.word.trim() && vocab.meaning.trim()
  ).length

  if (validVocabCount < 2) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">✍️ Quiz Viết</h2>
        <p className="text-gray-600 text-center py-8">
          {validVocabCount === 0 
            ? 'Không có từ vựng hợp lệ để kiểm tra' 
            : 'Cần ít nhất 2 từ vựng để bắt đầu quiz viết'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">✍️ Quiz Viết</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleMode}
            className={`px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${
              isReverse 
                ? 'bg-purple-500 text-white' 
                : 'bg-blue-500 text-white'
            }`}
          >
            <span className="text-sm font-medium">
              {isReverse ? '🇻🇳 → 🇺🇸' : '🇺🇸 → 🇻🇳'}
            </span>
          </button>
        </div>
      </div>

      {!quizStarted ? (
        <div className="text-center py-8">
          <div className="mb-6">
            <p className="text-gray-600 mb-2 text-lg">
              {isReverse 
                ? 'Viết từ tiếng Anh cho nghĩa tiếng Việt' 
                : 'Viết nghĩa tiếng Việt cho từ tiếng Anh'
              }
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Kiểm tra <strong>{validVocabCount} từ vựng</strong>
            </p>
          </div>
          <button
            onClick={startQuiz}
            className="px-8 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors text-lg font-semibold shadow-md"
          >
            ✍️ Bắt đầu Quiz Viết
          </button>
        </div>
      ) : showResult ? (
        <div className="text-center py-8">
          <h3 className="text-3xl font-bold mb-4">Kết quả</h3>
          <div className="text-6xl font-bold text-green-500 mb-4">
            {score}/{questions.length}
          </div>
          <p className="text-gray-600 mb-2 text-lg">
            {score === questions.length ? '🎉 Perfect! Tuyệt đối!' :
             score >= questions.length * 0.8 ? '🎉 Xuất sắc!' :
             score >= questions.length * 0.6 ? '💪 Good job!' :
             '📚 Cố gắng hơn nhé!'}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Bạn đã hoàn thành {questions.length} câu hỏi viết
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={resetQuiz}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              🔄 Làm lại
            </button>
            <button
              onClick={startQuiz}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              🎯 Bài mới
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Câu {currentQuestion + 1}/{questions.length}
              </span>
              <span className="text-sm font-semibold">Điểm: {score}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-xl p-8 mb-6 text-center border-2 border-blue-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              {isReverse 
                ? questions[currentQuestion]?.meaning
                : questions[currentQuestion]?.word
              }
            </h3>
            
            {questions[currentQuestion]?.type && (
              <p className="text-center text-sm text-gray-500 mb-2">
                ({questions[currentQuestion].type})
              </p>
            )}
            
            {questions[currentQuestion]?.example && (
              <p className="text-gray-600 italic mb-4 text-sm">
                "{questions[currentQuestion].example}"
              </p>
            )}
            
            <p className="text-gray-500 text-sm font-medium">
              {isReverse 
                ? 'Viết từ tiếng Anh' 
                : 'Viết nghĩa tiếng Việt'
              }
            </p>

            {showHint && !isReverse && (
              <p className="text-orange-500 text-sm mt-2 font-medium">
                💡 Gợi ý: {getHint()}
              </p>
            )}
          </div>

          {/* Answer Input */}
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isReverse 
                  ? "Nhập từ tiếng Anh..." 
                  : "Nhập nghĩa tiếng Việt..."
                }
                disabled={isChecking}
                className="w-full px-4 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                autoFocus
              />
              
              {isChecking && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                    <span className="text-sm text-gray-500">Đang kiểm tra...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={checkAnswer}
                disabled={!userAnswer.trim() || isChecking}
                className={`flex-1 py-3 rounded-lg transition-colors font-semibold ${
                  userAnswer.trim() && !isChecking
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {isChecking ? '⏳ Đang kiểm tra...' : '✅ Kiểm tra'}
              </button>
              
              {!isReverse && (
                <button
                  onClick={() => setShowHint(!showHint)}
                  disabled={isChecking}
                  className={`px-4 py-3 rounded-lg transition-colors font-medium ${
                    isChecking
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-orange-500 text-white hover:bg-orange-600'
                  }`}
                >
                  {showHint ? '🙈 Ẩn gợi ý' : '💡 Gợi ý'}
                </button>
              )}
            </div>

            {/* Quick Navigation - Chỉ hiển thị khi không phải đang kiểm tra */}
            {!isChecking && (
              <div className="flex justify-between text-sm text-gray-500">
                <button
                  onClick={() => {
                    setUserAnswer('')
                    setShowHint(false)
                    if (currentQuestion > 0) {
                      setCurrentQuestion(currentQuestion - 1)
                    }
                  }}
                  disabled={currentQuestion === 0}
                  className="disabled:opacity-50 disabled:cursor-not-allowed hover:text-gray-700 transition-colors"
                >
                  ⬅️ Câu trước
                </button>
                
                <button
                  onClick={() => {
                    setUserAnswer('')
                    setShowHint(false)
                    if (currentQuestion < questions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1)
                    }
                  }}
                  disabled={currentQuestion === questions.length - 1}
                  className="disabled:opacity-50 disabled:cursor-not-allowed hover:text-gray-700 transition-colors"
                >
                  Câu tiếp theo ➡️
                </button>
              </div>
            )}
          </div>

          {/* Hiển thị kết quả khi đang kiểm tra */}
          {isChecking && (
            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700 text-center">
                ⏱️ Tự động chuyển câu sau <strong>1.5 giây</strong>...
              </p>
            </div>
          )}

          {/* Instructions */}
          {!isChecking && (
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800 text-center">
                💡 <strong>Mẹo:</strong> Nhấn Enter để nhanh chóng kiểm tra đáp án
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default WritingQuiz