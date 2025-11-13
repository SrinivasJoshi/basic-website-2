const Button = ({ text, variant = 'primary', onClick, darkMode }) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'primary':
        return 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
      case 'secondary':
        return darkMode
          ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      case 'outline':
        return darkMode
          ? 'border border-gray-600 text-gray-300 hover:bg-gray-700'
          : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
      case 'danger':
        return 'bg-red-500 text-white hover:bg-red-600'
      case 'success':
        return 'bg-green-500 text-white hover:bg-green-600'
      default:
        return 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg'
    }
  }

  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 rounded-lg font-medium transition-all ${getVariantClass()}`}
    >
      {text}
    </button>
  )
}

export default Button
