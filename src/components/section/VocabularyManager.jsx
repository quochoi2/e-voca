import React, { useState } from 'react'
import FileImportExport from '../common/FileImportExport'
import VocabularyForm from '../common/VocabularyForm'
import VocabularyTable from '../common/VocabularyTable'
import FlashcardSection from './FlashcardSection'
import QuizSection from './QuizSection'
import WritingQuiz from './WritingQuiz'

const VocabularyManager = () => {
  const [vocabularies, setVocabularies] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingVocab, setEditingVocab] = useState(null)
  const [activeTab, setActiveTab] = useState('manage')

  // Các hàm xử lý giữ nguyên
  const handleAddVocab = (vocab) => {
    const newVocab = {
      ...vocab,
      id: Date.now()
    }
    setVocabularies([...vocabularies, newVocab])
    setShowForm(false)
  }

  const handleEditVocab = (vocab) => {
    setEditingVocab(vocab)
    setShowForm(true)
  }

  const handleUpdateVocab = (updatedVocab) => {
    setVocabularies(vocabularies.map(vocab => 
      vocab.id === updatedVocab.id ? updatedVocab : vocab
    ))
    setShowForm(false)
    setEditingVocab(null)
  }

  const handleDeleteVocab = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa từ vựng này?')) {
      setVocabularies(vocabularies.filter(vocab => vocab.id !== id))
    }
  }

  const handleImportData = (data) => {
    const formattedData = data.map((item, index) => ({
      id: index + 1,
      word: item['Từ vựng'] || item['word'] || '',
      type: item['Loại từ'] || item['type'] || '',
      meaning: item['Dịch nghĩa'] || item['meaning'] || '',
      example: item['Ví dụ'] || item['example'] || ''
    }))
    setVocabularies(formattedData)
  }

  const filteredVocabularies = vocabularies.filter(vocab =>
    vocab.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vocab.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vocab.type.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Tiêu đề với gradient đẹp */}
      <h1 className="text-4xl font-bold text-center mb-8 text-flow">
        E-Voca
      </h1>
      
      {/* Tab navigation */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab('manage')}
          className={`shrink-0 px-6 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'manage'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          📋 Quản lý từ vựng
        </button>
        <button
          onClick={() => setActiveTab('flashcard')}
          className={`shrink-0 px-6 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'flashcard'
              ? 'border-green-500 text-green-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          🎴 Flashcard
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`shrink-0 px-6 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'quiz'
              ? 'border-orange-500 text-orange-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          🎯 Kiểm tra
        </button>
        <button
          onClick={() => setActiveTab('writing')}
          className={`shrink-0 px-6 py-3 font-medium transition-colors border-b-2 ${
            activeTab === 'writing'
              ? 'border-red-500 text-red-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          ✍️ Viết
        </button>
      </div>

      {/* Tab content */}
      {activeTab === 'manage' && (
        <>
          <FileImportExport 
            onImport={handleImportData}
            onExport={vocabularies}
          />

          <div className="flex gap-4 mb-6 flex-wrap items-center">
            <input
              type="text"
              placeholder="🔍 Tìm kiếm từ vựng, nghĩa hoặc loại từ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 min-w-[300px] px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button 
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2 font-semibold shadow-md"
            >
              Thêm từ mới
            </button>
          </div>

          {showForm && (
            <VocabularyForm
              vocab={editingVocab}
              onSave={editingVocab ? handleUpdateVocab : handleAddVocab}
              onCancel={() => {
                setShowForm(false)
                setEditingVocab(null)
              }}
            />
          )}

          <VocabularyTable
            vocabularies={filteredVocabularies}
            onEdit={handleEditVocab}
            onDelete={handleDeleteVocab}
          />
        </>
      )}

      {activeTab === 'flashcard' && (
        <FlashcardSection vocabularies={vocabularies} />
      )}

      {activeTab === 'quiz' && (
        <QuizSection vocabularies={vocabularies} />
      )}

      {activeTab === 'writing' && (
        <WritingQuiz vocabularies={vocabularies} />
      )}
    </div>
  )
}

export default VocabularyManager