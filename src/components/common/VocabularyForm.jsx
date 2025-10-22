import React, { useState, useEffect } from 'react'

const VocabularyForm = ({ vocab, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    word: '',
    type: '',
    meaning: '',
    example: ''
  })

  useEffect(() => {
    if (vocab) {
      setFormData({
        word: vocab.word || '',
        type: vocab.type || '',
        meaning: vocab.meaning || '',
        example: vocab.example || ''
      })
    }
  }, [vocab])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.word.trim() || !formData.meaning.trim()) {
      alert('Vui lòng nhập từ vựng và nghĩa')
      return
    }

    if (vocab) {
      onSave({ ...vocab, ...formData })
    } else {
      onSave(formData)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b">
          <h3 className="text-xl font-semibold text-gray-800">
            {vocab ? '✏️ Sửa từ vựng' : '➕ Thêm từ vựng mới'}
          </h3>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Từ vựng *
              </label>
              <input
                type="text"
                name="word"
                value={formData.word}
                onChange={handleChange}
                placeholder="Nhập từ vựng..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Loại từ
              </label>
              <input
                type="text"
                name="type"
                value={formData.type}
                onChange={handleChange}
                placeholder="VD: noun, verb, adjective..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dịch nghĩa *
              </label>
              <input
                type="text"
                name="meaning"
                value={formData.meaning}
                onChange={handleChange}
                placeholder="Nhập nghĩa tiếng Việt..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ví dụ
              </label>
              <textarea
                name="example"
                value={formData.example}
                onChange={handleChange}
                placeholder="Nhập câu ví dụ..."
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              {vocab ? 'Cập nhật' : 'Thêm mới'}
            </button>
            <button 
              type="button" 
              onClick={onCancel}
              className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
            >
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default VocabularyForm