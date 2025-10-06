import React from 'react';
import ReactMarkdown from 'react-markdown';

const Preview = ({ content }) => {
  return (
    <div className="preview-panel">
      <div className="editor-header">
        Preview
      </div>
      <div className="preview-content">
        <ReactMarkdown>
          {content || 'Nothing to preview yet...'}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default Preview;
