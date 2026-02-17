'use client';

import { Upload } from "lucide-react";
import { useState, useRef } from "react";

interface FileUploadProps {
  onFileContent: (content: string) => void;
  onError: (message: string) => void;
}

export function FileUpload({ onFileContent, onError }: FileUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      onError("File too large. Max size is 5MB.");
      return;
    }

    if (!file.name.endsWith('.eml') && !file.name.endsWith('.mbox') && !file.name.endsWith('.txt')) {
      onError("Invalid file type. Please upload .eml, .mbox, or .txt files.");
      return;
    }

    setIsLoading(true);
    const reader = new FileReader();
    
    reader.onload = (evt) => {
      const text = evt.target?.result as string;
      if (text) {
        onFileContent(text);
      }
      setIsLoading(false);
    };
    
    reader.onerror = () => {
      onError("Error reading file");
      setIsLoading(false);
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
      onDragOver={(e) => {
        e.preventDefault();
        setDragActive(true);
      }}
      onDragLeave={() => setDragActive(false)}
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer ${
        dragActive 
          ? "border-accent bg-accent/10" 
          : "border-border-default hover:border-border-strong hover:bg-hover"
      }`}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".eml,.mbox,.txt"
        onChange={handleChange}
        className="hidden"
      />
      
      {isLoading ? (
        <div className="flex flex-col items-center gap-2">
          <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <span className="text-text-secondary text-xs">Scanning receipt...</span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2">
          <div className="p-2 bg-hover rounded-full">
            <Upload className="w-4 h-4 text-accent" />
          </div>
          <div>
            <p className="text-text-primary text-sm font-medium mb-1">
              Drop email receipt here
            </p>
            <p className="text-text-tertiary text-xs">
              or click to browse (.eml, .mbox)
            </p>
          </div>
        </div>
      )}
    </div>
  );
}