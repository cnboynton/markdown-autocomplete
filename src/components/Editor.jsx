import React from 'react';

const Editor = ({ value, onChange, placeholder = "Start writing your markdown..." }) => {
  return (
    <div className="editor-panel">
      <div className="editor-header">
        Editor
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="editor-textarea"
      />
    </div>
  );
};

export default Editor;
