import React from 'react'
import * as XLSX from 'xlsx'

const FileImportExport = ({ onImport, onExport }) => {
  const handleFileImport = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result)
        const workbook = XLSX.read(data, { type: 'array' })
        const worksheet = workbook.Sheets[workbook.SheetNames[0]]
        const jsonData = XLSX.utils.sheet_to_json(worksheet)
        
        onImport(jsonData)
        event.target.value = ''
        alert(`Đã import thành công ${jsonData.length} từ vựng!`)
      } catch (error) {
        alert('Lỗi khi đọc file. Vui lòng kiểm tra định dạng file.')
        console.error('Import error:', error)
      }
    }
    reader.readAsArrayBuffer(file)
  }

  const handleExportExcel = () => {
    if (onExport.length === 0) {
      alert('Không có dữ liệu để xuất!')
      return
    }

    try {
      const worksheet = XLSX.utils.json_to_sheet(onExport.map(vocab => ({
        'STT': vocab.id,
        'Từ vựng': vocab.word,
        'Loại từ': vocab.type,
        'Dịch nghĩa': vocab.meaning,
        'Ví dụ': vocab.example
      })))
      
      const workbook = XLSX.utils.book_new()
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Từ vựng')
      XLSX.writeFile(workbook, 'tu-vung-tieng-anh.xlsx')
      alert(`Đã xuất thành công ${onExport.length} từ vựng!`)
    } catch (error) {
      alert('Lỗi khi xuất file!')
      console.error('Export error:', error)
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <div className="flex gap-6 items-end flex-wrap">
        <div className="flex-1 min-w-[300px]">
          <label className="block cursor-pointer bg-gray-50 p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors">
            <span className="flex items-center gap-2 text-gray-700">
              📥 Import Excel
            </span>
            <input
              type="file"
              accept=".xlsx, .xls"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>
          <p className="text-sm text-gray-500 mt-2">
            File cần có cột: Từ vựng, Loại từ, Dịch nghĩa, Ví dụ
          </p>
        </div>
        
        <button 
          onClick={handleExportExcel}
          className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2 self-start"
          disabled={onExport.length === 0}
        >
          📤 Export Excel
        </button>
      </div>
    </div>
  )
}

export default FileImportExport