
import React, { useCallback } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';

interface FileUploaderProps {
  onUpload: (files: File[]) => void;
  onError?: (message: string) => void;
}

export const FileUploader = ({ onUpload, onError }: FileUploaderProps) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles?.length > 0) {
      onUpload(acceptedFiles);
    }
  }, [onUpload]);

  const onDropRejected = useCallback((rejections: FileRejection[]) => {
    const first = rejections[0]?.errors[0];
    onError?.(first?.message ?? 'That file could not be uploaded. Use a PDF, DOC, DOCX or RTF file under 5MB.');
  }, [onError]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    onDropRejected,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/rtf': ['.rtf']
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    maxFiles: 1
  });

  return (
    <div>
      <div 
        {...getRootProps()} 
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-zordie-600 bg-zordie-50/20' : 'border-gray-300 hover:border-zordie-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="h-12 w-12 mx-auto mb-4 text-zordie-600" />
        <p className="font-medium mb-1">
          {isDragActive ? 'Drop the file here' : 'Drag and drop your resume here'}
        </p>
        <p className="text-sm text-gray-500 mb-4">or</p>
        <Button 
          type="button" 
          variant="outline"
          className="mx-auto"
        >
          Browse files
        </Button>
      </div>
    </div>
  );
};
