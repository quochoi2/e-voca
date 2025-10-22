import React, { useState, useEffect } from 'react'

const FlashcardSection = ({ vocabularies }) => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [studyMode, setStudyMode] = useState(false)

  const validVocabularies = vocabularies.filter(vocab => 
    vocab.word && vocab.meaning
  )

  const currentCard = validVocabularies[currentCardIndex]

  useEffect(() => {
    setCurrentCardIndex(0)
    setIsFlipped(false)
    setShowAnswer(false)
  }, [vocabularies])

  const nextCard = () => {
    setIsFlipped(false)
    setShowAnswer(false)
    setCurrentCardIndex((prev) => 
      prev === validVocabularies.length - 1 ? 0 : prev + 1
    )
  }

  const prevCard = () => {
    setIsFlipped(false)
    setShowAnswer(false)
    setCurrentCardIndex((prev) => 
      prev === 0 ? validVocabularies.length - 1 : prev - 1
    )
  }

  const handleCardClick = () => {
    setIsFlipped(!isFlipped)
    setShowAnswer(!showAnswer)
  }

  const speakWord = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-US'
      utterance.rate = 0.8
      speechSynthesis.speak(utterance)
    } else {
      alert('Trình duyệt của bạn không hỗ trợ phát âm')
    }
  }

  if (validVocabularies.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500 text-lg">
          📝 Chưa có từ vựng nào để học. Hãy thêm từ mới hoặc import file Excel!
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">🎴 Học với Flashcard</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {currentCardIndex + 1} / {validVocabularies.length}
          </span>
          <button
            onClick={() => setStudyMode(!studyMode)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              studyMode 
                ? 'bg-purple-500 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {studyMode ? '📚 Đang học' : '📖 Bắt đầu học'}
          </button>
        </div>
      </div>

      {studyMode ? (
        <div className="flex flex-col items-center space-y-6">
          {/* Flashcard */}
          <div 
            className={`w-full max-w-md h-64 cursor-pointer transition-all duration-500 transform ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
            style={{ perspective: '1000px' }}
            onClick={handleCardClick}
          >
            <div className={`relative w-full h-full transition-transform duration-500 ${
              isFlipped ? 'rotate-y-180' : ''
            }`} style={{ transformStyle: 'preserve-3d' }}>
              
              {/* Mặt trước - Từ vựng */}
              <div className={`absolute inset-0 w-full h-full bg-linear-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg flex flex-col justify-center items-center p-6 text-white ${
                isFlipped ? 'opacity-0' : 'opacity-100'
              } transition-opacity duration-300`} style={{ backfaceVisibility: 'hidden' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakWord(currentCard.word)
                  }}
                  className="absolute top-4 right-4 p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
                >
                  🔊
                </button>
                <h3 className="text-3xl font-bold mb-4 text-center">{currentCard.word}</h3>
                <p className="text-blue-100 text-sm">{currentCard.type}</p>
                <p className="text-white text-opacity-70 text-sm mt-4">👆 Click để xem nghĩa</p>
              </div>

              {/* Mặt sau - Nghĩa và ví dụ */}
              <div className={`absolute inset-0 w-full h-full bg-linear-to-r from-green-500 to-teal-600 rounded-xl shadow-lg flex flex-col justify-center items-center p-6 text-white ${
                isFlipped ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-300`} style={{ 
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)'
              }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    speakWord(currentCard.word)
                  }}
                  className="absolute top-4 right-4 p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-all"
                >
                  🔊
                </button>
                <h3 className="text-3xl font-bold mb-2 text-center">{currentCard.word}</h3>
                <p className="text-xl mb-3 text-center">{currentCard.meaning}</p>
                {currentCard.example && (
                  <p className="text-green-100 text-sm text-center italic mt-2">
                    "{currentCard.example}"
                  </p>
                )}
                <p className="text-white text-opacity-70 text-sm mt-4">👆 Click để quay lại</p>
              </div>
            </div>
          </div>

          {/* Điều hướng */}
          <div className="flex gap-4">
            <button
              onClick={prevCard}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
            >
              ⬅️ Trước
            </button>
            <button
              onClick={nextCard}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
            >
              Tiếp theo ➡️
            </button>
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-md bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${((currentCardIndex + 1) / validVocabularies.length) * 100}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">
            Sẵn sàng học {validVocabularies.length} từ vựng?
          </p>
          <button
            onClick={() => setStudyMode(true)}
            className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold"
          >
            Bắt đầu học ngay
          </button>
        </div>
      )}
    </div>
  )
}

export default FlashcardSection