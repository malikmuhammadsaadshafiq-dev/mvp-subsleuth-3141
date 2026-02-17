'use client';

import { useState, useRef } from 'react';
import { Upload, FileText } from 'lucide-react';

interface FileUploadZoneProps {
  onFileContent: (content: string) => void;
  isLoading?: boolean;
}

export function FileUploadZone({ onFileContent, isLoading }: FileUploadZoneProps) {
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File too large. Max 5MB.');
      return;
    }
    
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      onFileContent(text);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer interactive ${
        dragActive ? 'border-[#a78bfa] bg-[#a78bfa]/10' : 'border-white/[.08] hover:border-white/[.15]'
      }`}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".eml,.mbox,.txt,.html"
        onChange={handleChange}
        className="hidden"
      />
      <div className="flex flex-col items-center gap-3">
        {isLoading ? (
          <div className="w-8 h-8 border-2 border-[#a78bfa] border-t-transparent rounded-full animate-spin" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-white/[.05] flex items-center justify-center">
            {fileName ? <FileText className="w-5 h-5 text-[#a78bfa]" /> : <Upload className="w-5 h-5 text-[#a78bfa]" />}
          </div>
        )}
        <div>
          <p className="text-sm font-medium text-white">
            {fileName ? fileName : 'Drop email receipt here or click to browse'}
          </p>
          <p className="text-xs text-white/40 mt-1">Supports .eml, .mbox, .txt files up to 5MB</p>
        </div>
      </div>
    </div>
  );
}