import React from 'react'
import * as XLSX from 'xlsx'

const SampleExcelCreator = () => {
  const createSampleFile = () => {
    const vocabularyData = [
      { 'STT': 1, 'Từ vựng': 'apple', 'Loại từ': 'noun', 'Dịch nghĩa': 'quả táo', 'Ví dụ': 'I eat an apple every day.' },
      { 'STT': 2, 'Từ vựng': 'beautiful', 'Loại từ': 'adjective', 'Dịch nghĩa': 'đẹp', 'Ví dụ': 'She has a beautiful smile.' },
      { 'STT': 3, 'Từ vựng': 'computer', 'Loại từ': 'noun', 'Dịch nghĩa': 'máy tính', 'Ví dụ': 'I use my computer for work and study.' },
      { 'STT': 4, 'Từ vựng': 'develop', 'Loại từ': 'verb', 'Dịch nghĩa': 'phát triển', 'Ví dụ': 'We need to develop new skills.' },
      { 'STT': 5, 'Từ vựng': 'education', 'Loại từ': 'noun', 'Dịch nghĩa': 'giáo dục', 'Ví dụ': 'Education is important for everyone.' },
      { 'STT': 6, 'Từ vựng': 'friend', 'Loại từ': 'noun', 'Dịch nghĩa': 'bạn bè', 'Ví dụ': 'She is my best friend.' },
      { 'STT': 7, 'Từ vựng': 'garden', 'Loại từ': 'noun', 'Dịch nghĩa': 'vườn', 'Ví dụ': 'We grow vegetables in our garden.' },
      { 'STT': 8, 'Từ vựng': 'happy', 'Loại từ': 'adjective', 'Dịch nghĩa': 'hạnh phúc', 'Ví dụ': 'I feel very happy today.' },
      { 'STT': 9, 'Từ vựng': 'internet', 'Loại từ': 'noun', 'Dịch nghĩa': 'mạng internet', 'Ví dụ': 'The internet connects people around the world.' },
      { 'STT': 10, 'Từ vựng': 'journey', 'Loại từ': 'noun', 'Dịch nghĩa': 'hành trình', 'Ví dụ': 'The journey was long but interesting.' }
    ]

    const workbook = XLSX.utils.book_new()
    const worksheet = XLSX.utils.json_to_sheet(vocabularyData)
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Từ vựng')
    XLSX.writeFile(workbook, 'tu-vung-tieng-anh-mau.xlsx')
    
    alert('✅ Đã tạo file mẫu thành công!')
  }

  return (
    <div className="bg-blue-50 p-4 rounded-lg mb-4">
      <h3 className="text-lg font-semibold mb-2">📋 File mẫu</h3>
      <p className="text-sm text-gray-600 mb-3">
        Tải file Excel mẫu để import vào ứng dụng
      </p>
      <button 
        onClick={createSampleFile}
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
      >
        📥 Tải file mẫu
      </button>
    </div>
  )
}

export default SampleExcelCreator