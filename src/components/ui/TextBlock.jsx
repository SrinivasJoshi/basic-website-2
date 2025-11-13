const TextBlock = ({ text, darkMode }) => {
  return (
    <div className={`prose max-w-none ${darkMode ? 'prose-invert' : ''}`}>
      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
        {text}
      </p>
    </div>
  )
}

export default TextBlock
