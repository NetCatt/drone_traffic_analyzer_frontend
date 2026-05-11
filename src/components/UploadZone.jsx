import { useState, useRef } from "react";

export default function UploadZone({ onUpload }) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState(null);
  const inputRef = useRef(null);

  function handleFile(file) {
    if (!file) return;
    if (!file.type.startsWith("video/")) {
      alert("Please upload a video file.");
      return;
    }
    setFileName(file.name);
    onUpload(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleClick() {
    inputRef.current?.click();
  }

  function handleInputChange(e) {
    handleFile(e.target.files[0]);
  }

  return (
    <div
      id="upload-zone"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={handleClick}
      className={`
        relative w-full max-w-xl cursor-pointer
        rounded-2xl p-12
        border-2 border-dashed transition-all duration-300
        flex flex-col items-center justify-center gap-4
        ${
          isDragging
            ? "border-accent-cyan bg-accent-cyan/5 scale-[1.02] glow-cyan"
            : "border-surface-600 hover:border-accent-blue/50 hover:bg-surface-800/50"
        }
      `}
    >
      {/* Upload Icon */}
      <div className={`
        w-20 h-20 rounded-2xl flex items-center justify-center
        transition-all duration-300
        ${isDragging ? "bg-accent-cyan/10" : "bg-surface-800"}
      `}>
        <svg
          className={`w-10 h-10 transition-colors duration-300 ${
            isDragging ? "text-accent-cyan" : "text-slate-400"
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
      </div>

      {/* Text */}
      <div className="text-center">
        <p className="text-lg font-semibold text-slate-200">
          {isDragging ? "Drop your video here" : "Drag & drop drone footage"}
        </p>
        <p className="text-sm text-slate-500 mt-1">
          or <span className="text-accent-blue hover:underline">browse files</span> · MP4, MOV, AVI · Max 50MB
        </p>
      </div>

      {fileName && (
        <div className="mt-2 px-4 py-2 bg-accent-blue/10 border border-accent-blue/20 rounded-lg text-sm text-accent-blue">
          {fileName}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
