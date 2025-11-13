# C1 Clone - Generative UI Chat

A clone of C1 by Thesys - an AI chat interface that responds with live, interactive UI components instead of plain text.

## Features

- **Generative UI**: AI responses render as interactive components (cards, tables, charts, forms)
- **Real-time Rendering**: Seamless UI component streaming in chat
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Works on all devices
- **Multiple UI Components**:
  - 📊 Charts (Bar, Line, Pie)
  - 📝 Forms with validation
  - 📋 Data Tables
  - 🎴 Cards with actions
  - 🔘 Buttons and interactive elements
  - 📐 Grid layouts

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Example Prompts

Try these prompts to see different UI components:

- "Show me a dashboard with sales data"
- "Create a user registration form"
- "Display a product comparison table"
- "Generate a weather widget"
- "Show me pricing plans"

## Project Structure

```
src/
├── components/
│   ├── ChatInterface.jsx      # Main chat UI
│   ├── MessageBubble.jsx       # Message display
│   ├── UIRenderer.jsx          # Component renderer
│   └── ui/                     # UI components
│       ├── Card.jsx
│       ├── Table.jsx
│       ├── Form.jsx
│       ├── Chart.jsx
│       ├── Button.jsx
│       └── TextBlock.jsx
├── utils/
│   └── mockLLM.js             # Mock AI responses
├── App.jsx
├── main.jsx
└── index.css
```

## How It Works

1. User sends a message
2. Mock LLM analyzes the input and returns structured UI component data
3. UIRenderer parses the response and renders appropriate components
4. Components appear seamlessly in the chat interface

## Future Enhancements

- [ ] Connect to real LLM API (OpenAI, Anthropic, etc.)
- [ ] Add streaming animations
- [ ] More component types
- [ ] Component customization
- [ ] Export/share functionality
- [ ] Message history persistence

## License

MIT
