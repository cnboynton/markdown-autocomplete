# ChatMD - Markdown Editor with AI Autocomplete

A modern, responsive markdown editor built with React, Vite, and TailwindCSS v4 that features live preview and GPT-powered autocomplete suggestions.

## ✨ Features

- **📝 Live Markdown Editor**: Real-time editing with syntax highlighting
- **👁️ Live Preview**: Instant markdown rendering on the right side
- **🤖 AI Autocomplete**: GPT-powered suggestions to enhance your content
- **🌙 Dark Theme**: Beautiful dark mode interface
- **📱 Responsive Design**: Works seamlessly on desktop and mobile
- **⚡ Fast & Modern**: Built with Vite for lightning-fast development

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. Navigate to the project directory:
   ```bash
   cd /Users/chesterboynton/Desktop/pers/markdown-autocomplete
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your OpenAI API key:
   - Create a `.env` file in the root directory
   - Add your OpenAI API key:
     ```
     VITE_OPENAI_API_KEY=your_openai_api_key_here
     ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Usage

1. **Write Markdown**: Use the left panel to write your markdown content
2. **Live Preview**: See your content rendered in real-time on the right panel
3. **AI Autocomplete**: Click the "✨ Autocomplete with AI" button to get intelligent suggestions
4. **Responsive**: The editor automatically adjusts to different screen sizes

## 🏗️ Project Structure

```
markdown-autocomplete/
├── src/
│   ├── components/
│   │   ├── Editor.jsx      # Markdown editor component
│   │   ├── Preview.jsx    # Live preview component
│   │   └── Toolbar.jsx    # Toolbar with AI button
│   ├── api/
│   │   └── openai.js      # OpenAI API integration
│   ├── App.jsx            # Main application component
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles with TailwindCSS v4
├── index.html             # HTML template
├── tailwind.config.js     # TailwindCSS configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Technologies Used

- **React 19**: Modern React with hooks
- **Vite**: Fast build tool and development server
- **TailwindCSS v4**: Latest utility-first CSS framework
- **react-markdown**: Markdown rendering component
- **OpenAI API**: GPT-powered content generation

## 🔧 Configuration

### TailwindCSS v4
The project uses TailwindCSS v4 with:
- New `@import 'tailwindcss'` syntax
- PostCSS plugin separation (`@tailwindcss/postcss`)
- Dark mode support
- Custom monospace font (JetBrains Mono)

### OpenAI Integration
The AI autocomplete feature:
- Uses GPT-3.5-turbo model
- Sends the last 20 lines of content as context
- Generates relevant markdown continuations
- Handles errors gracefully

## 📦 Build for Production

To build the project for production:

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment to platforms like Vercel, Netlify, or any static hosting service.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `VITE_OPENAI_API_KEY` environment variable in Vercel's dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any static hosting service that supports environment variables.

## 🔧 Troubleshooting

If you encounter the PostCSS plugin error, make sure you have:
1. Installed `@tailwindcss/postcss` with `npm install -D @tailwindcss/postcss`
2. Updated your `postcss.config.js` to use `@tailwindcss/postcss`
3. Updated your CSS to use `@import 'tailwindcss'` instead of the old directives
4. Proper TailwindCSS v4 configuration

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- OpenAI for providing the GPT API
- The React and Vite teams for excellent tooling
- TailwindCSS for the beautiful utility classes
- The open source community for inspiration