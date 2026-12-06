'use client';

import type { ChangeEvent, RefObject } from 'react';
import { Upload } from 'lucide-react';

interface FileDropZoneProps {
  fileObject: File | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function FileDropZone({
  fileObject,
  fileInputRef,
  onFileUpload,
}: FileDropZoneProps) {
  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => fileInputRef.current?.click()}
        className="w-full border-2 border-dashed border-zinc-300 dark:border-zinc-800 rounded-xl p-6 text-center hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors bg-zinc-50/50 dark:bg-zinc-950/50 space-y-1.5"
      >
        <Upload className="w-7 h-7 text-zinc-400 mx-auto" aria-hidden="true" />
        <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
          {fileObject ? fileObject.name : 'Select a file to inspect metadata'}
        </div>
        <div className="text-[11px] text-zinc-500">
          Supports PDF, DOCX, DOCM, ZIP, EXE, PNG, JPG
        </div>
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={onFileUpload}
        aria-label="Upload file for threat analysis"
        className="sr-only"
      />
    </div>
  );
}
