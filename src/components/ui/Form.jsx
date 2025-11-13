import { useState } from 'react'

const Form = ({ title, fields, onSubmit, darkMode }) => {
  const [formData, setFormData] = useState({})

  const handleChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSubmit) {
      onSubmit(formData)
    }
    console.log('Form submitted:', formData)
  }

  const renderField = (field) => {
    const baseInputClass = `w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-500 ${
      darkMode
        ? 'bg-gray-700 border-gray-600 text-white'
        : 'bg-white border-gray-300 text-gray-900'
    }`

    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleChange(field.name, e.target.value)}
            required={field.required}
            className={baseInputClass}
          />
        )

      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleChange(field.name, e.target.value)}
            required={field.required}
            rows={field.rows || 4}
            className={baseInputClass}
          />
        )

      case 'select':
        return (
          <select
            value={formData[field.name] || ''}
            onChange={(e) => handleChange(field.name, e.target.value)}
            required={field.required}
            className={baseInputClass}
          >
            <option value="">Select {field.label}</option>
            {field.options?.map((option, idx) => (
              <option key={idx} value={option.value || option}>
                {option.label || option}
              </option>
            ))}
          </select>
        )

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={formData[field.name] || false}
              onChange={(e) => handleChange(field.name, e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
            />
            <label className={`ml-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {field.label}
            </label>
          </div>
        )

      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, idx) => (
              <div key={idx} className="flex items-center">
                <input
                  type="radio"
                  name={field.name}
                  value={option.value || option}
                  checked={formData[field.name] === (option.value || option)}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                />
                <label className={`ml-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {option.label || option}
                </label>
              </div>
            ))}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className={`rounded-lg border p-6 ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      {title && (
        <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          {title}
        </h3>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields?.map((field, idx) => (
          <div key={idx}>
            {field.type !== 'checkbox' && (
              <label className={`block mb-2 text-sm font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
            )}
            {renderField(field)}
          </div>
        ))}

        <button
          type="submit"
          className="w-full px-6 py-3 rounded-lg font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-all"
        >
          Submit
        </button>
      </form>
    </div>
  )
}

export default Form
