import React from 'react';

const Toolbar = ({ onAutocomplete, isLoading }) => {
  return (
    <div className="toolbar">
      <div className="toolbar-title">
        ChatMD - Markdown Editor with AI Autocomplete
      </div>
      <button
        onClick={onAutocomplete}
        disabled={isLoading}
        className="autocomplete-btn"
      >
        {isLoading ? (
          <>
            <span className="loading-spinner"></span>
            Generating...
          </>
        ) : (
          <>
            ✨ Autocomplete with AI
          </>
        )}
      </button>
    </div>
  );
};

export default Toolbar;
