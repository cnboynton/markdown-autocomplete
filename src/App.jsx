import React, { useState } from 'react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import Toolbar from './components/Toolbar';
import { generateMarkdownSuggestion } from './api/openai';

function App() {
  const [markdown, setMarkdown] = useState(`# Welcome to AutoMark

This is a **markdown editor** with live preview and AI-powered autocomplete.


## Getting Started

Try writing some markdown below, then click the "✨ Autocomplete with AI" button to see the magic happen!

---

*Happy writing!*`);

  const [isLoading, setIsLoading] = useState(false);

  const handleAutocomplete = async () => {
    if (!markdown.trim()) {
      alert('Please write some content first before using autocomplete.');
      return;
    }

    setIsLoading(true);
    try {
      const suggestion = await generateMarkdownSuggestion(markdown);
      if (suggestion) {
        setMarkdown(prev => prev + '\n\n' + suggestion);
      }
    } catch (error) {
      alert(`Error generating suggestion: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h1>ChatMD</h1>
        <p>Markdown Editor with AI Autocomplete</p>
      </div>

      {/* Main Content */}
      <div className="editor-container">
        {/* Editor */}
        <Editor 
          value={markdown} 
          onChange={setMarkdown}
          placeholder="Start writing your markdown..."
        />

        {/* Preview */}
        <Preview content={markdown} />
      </div>

      {/* Toolbar */}
      <Toolbar onAutocomplete={handleAutocomplete} isLoading={isLoading} />
    </div>
  );
}

export default App;