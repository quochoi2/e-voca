import React, { useState, useEffect } from 'react'

const QuizSection = ({ vocabularies }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizStarted, setQuizStarted] = useState(false)
  const [questions, setQuestions] = useState([])
  const [isSpeaking, setIsSpeaking] = useState(false)

  const generateQuestions = () => {
    // Sử dụng tất cả từ vựng có sẵn, không giới hạn số lượng
    const validVocabularies = vocabularies.filter(vocab => 
      vocab.word && vocab.meaning && vocab.word.trim() && vocab.meaning.trim()
    )
    
    return validVocabularies.map(vocab => {
      // Lấy các từ khác để tạo đáp án sai
      const otherVocabularies = validVocabularies.filter(v => v.id !== vocab.id)
      const wrongAnswers = otherVocabularies
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(3, otherVocabularies.length)) // Đảm bảo không vượt quá số từ có sẵn
        .map(v => v.meaning)
      
      const answers = [...wrongAnswers, vocab.meaning].sort(() => Math.random() - 0.5)
      
      return {
        word: vocab.word,
        correctAnswer: vocab.meaning,
        answers,
        example: vocab.example,
        type: vocab.type
      }
    })
  }

  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel()
      
      setIsSpeaking(true)
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      utterance.pitch = 1
      utterance.volume = 1
      
      utterance.onend = () => {
        setIsSpeaking(false)
      }
      
      utterance.onerror = () => {
        setIsSpeaking(false)
      }
      
      speechSynthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const startQuiz = () => {
    const newQuestions = generateQuestions()
    
    if (newQuestions.length === 0) {
      alert('Không có từ vựng hợp lệ để tạo bài kiểm tra!')
      return
    }
    
    setQuestions(newQuestions)
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
    setIsSpeaking(false)
  }

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer)
    if (answer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  // Tự động chuyển câu sau 2 giây khi đã chọn đáp án
  useEffect(() => {
    if (selectedAnswer) {
      const timer = setTimeout(() => {
        stopSpeaking()
        
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1)
          setSelectedAnswer(null)
        } else {
          setShowResult(true)
        }
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [selectedAnswer, currentQuestion, questions.length])

  const resetQuiz = () => {
    stopSpeaking()
    setQuizStarted(false)
    setQuestions([])
    setCurrentQuestion(0)
    setScore(0)
    setShowResult(false)
    setSelectedAnswer(null)
    setIsSpeaking(false)
  }

  const validVocabCount = vocabularies.filter(vocab => 
    vocab.word && vocab.meaning && vocab.word.trim() && vocab.meaning.trim()
  ).length

  if (validVocabCount < 2) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Kiểm tra từ vựng</h2>
        <p className="text-gray-600 text-center py-8">
          {validVocabCount === 0 
            ? 'Không có từ vựng hợp lệ để kiểm tra' 
            : 'Cần ít nhất 2 từ vựng để bắt đầu kiểm tra'
          }
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🎯 Kiểm tra từ vựng</h2>

      {!quizStarted ? (
        <div className="text-center py-8">
          <div className="mb-6">
            <p className="text-gray-600 mb-2 text-lg">
              Chọn đáp án đúng với nghĩa của từ
            </p>
            <p className="text-sm text-gray-500 mb-4">
              Kiểm tra <strong>{validVocabCount} từ vựng</strong>
            </p>
          </div>
         
          <button
            onClick={startQuiz}
            className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold"
          >
            🎯 Bắt đầu kiểm tra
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
             score >= questions.length * 0.6 ? '👍 Tốt lắm!' : 
             '💪 Cố gắng hơn nhé!'}
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Bạn đã hoàn thành {questions.length} câu hỏi
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={resetQuiz}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              🔄 Làm lại
            </button>
            <button
              onClick={startQuiz}
              className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              🎯 Bài kiểm tra mới
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">
                Câu {currentQuestion + 1}/{questions.length}
              </span>
              <span className="text-sm font-semibold">Điểm: {score}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6 border-2 border-blue-100 relative">
            <div className="absolute top-4 right-4 flex gap-2">
              {isSpeaking ? (
                <button
                  onClick={stopSpeaking}
                  className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-md"
                  title="Dừng phát âm"
                >
                  ⏹️
                </button>
              ) : (
                <button
                  onClick={() => speakWord(questions[currentQuestion]?.word)}
                  className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-md"
                  title="Phát âm lại"
                >
                  🔊
                </button>
              )}
            </div>

            <h3 className="text-3xl font-bold text-center mb-4 text-gray-800 pr-16">
              "{questions[currentQuestion]?.word}"
            </h3>
            
            {questions[currentQuestion]?.type && (
              <p className="text-center text-sm text-gray-500 mb-2">
                ({questions[currentQuestion].type})
              </p>
            )}
            
            {questions[currentQuestion]?.example && (
              <p className="text-gray-600 text-center italic mb-4">
                "{questions[currentQuestion].example}"
              </p>
            )}
            
            <p className="text-sm text-gray-500 text-center">
              Chọn nghĩa đúng {isSpeaking && '(Đang phát âm...)'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {questions[currentQuestion]?.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(answer)}
                disabled={selectedAnswer}
                className={`p-4 rounded-lg text-left transition-colors duration-300 font-medium ${
                  selectedAnswer 
                    ? answer === questions[currentQuestion].correctAnswer
                      ? 'bg-green-500 text-white'
                      : answer === selectedAnswer
                      ? 'bg-red-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                    : 'bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm ${
                    selectedAnswer 
                      ? answer === questions[currentQuestion].correctAnswer
                        ? 'bg-white text-green-500 border-white'
                        : answer === selectedAnswer
                        ? 'bg-white text-red-500 border-white'
                        : 'border-gray-400 text-gray-400'
                      : 'border-gray-400 text-gray-600'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  {answer}
                </span>
              </button>
            ))}
          </div>

          {/* Hiển thị kết quả và đếm ngược */}
          {selectedAnswer && (
            <div className="text-center space-y-4">
              <div className={`p-4 rounded-lg ${
                selectedAnswer === questions[currentQuestion].correctAnswer
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
              }`}>
                <p className="font-semibold text-lg">
                  {selectedAnswer === questions[currentQuestion].correctAnswer
                    ? '✅ Chính xác!'
                    : '❌ Sai rồi!'
                  }
                </p>
                {selectedAnswer !== questions[currentQuestion].correctAnswer && (
                  <p className="text-sm mt-2">
                    Đáp án đúng: <strong className="text-green-700">{questions[currentQuestion].correctAnswer}</strong>
                  </p>
                )}
                <p className="text-sm text-gray-600 mt-2">
                  Tự động chuyển câu sau: <span className="font-bold">2</span> giây...
                </p>
              </div>
            </div>
          )}

          {/* Hướng dẫn */}
          {!selectedAnswer && (
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-600">
                💡 Chọn đáp án đúng • Câu hỏi sẽ tự động chuyển sau 2 giây
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default QuizSection