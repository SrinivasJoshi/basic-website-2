import { User, Sparkles } from 'lucide-react'
import UIRenderer from './UIRenderer'

const MessageBubble = ({ message, darkMode }) => {
  const isUser = message.type === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser
          ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
          : 'bg-gradient-to-br from-purple-500 to-pink-500'
      }`}>
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <Sparkles className="w-5 h-5 text-white" />
        )}
      </div>

      {/* Message Content */}
      <div className={`flex-1 max-w-3xl ${isUser ? 'flex justify-end' : ''}`}>
        {isUser ? (
          <div className={`px-4 py-3 rounded-2xl inline-block ${
            darkMode ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
          }`}>
            {message.content}
          </div>
        ) : (
          <div className="space-y-3">
            <UIRenderer content={message.content} darkMode={darkMode} />
          </div>
        )}
      </div>
    </div>
  )
}

export default MessageBubble
