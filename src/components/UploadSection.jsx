import React, { useState } from 'react';
import './UploadSection.css';

const UploadSection = ({ onAnalyze }) => {
  const [textInput, setTextInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...droppedFiles]);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAnalyzeClick = () => {
    if (textInput.trim() || files.length > 0) {
      onAnalyze({ text: textInput, files });
    }
  };

  return (
    <section className="upload-section">
      <div className="input-container glass-panel">
        
        <div className="tabs">
          <button className="tab active">Text Input</button>
          <button className="tab">File Upload</button>
        </div>

        <div className="input-area">
          <textarea 
            className="glass-input text-area" 
            placeholder="Paste your text here to check for plagiarism..."
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
          />
        </div>

        <div className="divider">
          <span>OR</span>
        </div>

        <div 
          className={`drop-zone glass-panel ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📄</div>
          <h3>Drag & Drop files here</h3>
          <p>Supports .txt, .pdf, .docx</p>
          <label className="glass-button secondary-btn">
            Browse Files
            <input type="file" multiple onChange={handleFileSelect} className="hidden-input" />
          </label>
        </div>

        {files.length > 0 && (
          <div className="file-list">
            <h4>Selected Files:</h4>
            <ul>
              {files.map((file, idx) => (
                <li key={idx} className="file-item glass-panel">
                  <span className="file-name">{file.name}</span>
                  <button className="remove-btn" onClick={() => removeFile(idx)}>✕</button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="action-row">
          <button 
            className="glass-button primary analyze-btn" 
            onClick={handleAnalyzeClick}
            disabled={!textInput.trim() && files.length === 0}
          >
            Start Analysis
          </button>
        </div>
      </div>
    </section>
  );
};

export default UploadSection;
