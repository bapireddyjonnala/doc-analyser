import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { LegalDocument } from '@/types';

interface DocumentUploaderProps {
  onUpload: (file: File, text: string) => void;
}

export const DocumentUploader = ({ onUpload }: DocumentUploaderProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const extractText = async (file: File): Promise<string> => {
    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = async (e) => {
        try {
          const result = e.target?.result;
          
          if (!result) {
            reject(new Error('Failed to read file'));
            return;
          }
          
          let text = '';
          
          // Handle text files
          if (fileExtension === 'txt') {
            text = result as string;
          }
          // Handle PDF files
          else if (fileExtension === 'pdf') {
            // Use simple text extraction for PDF
            const arrayBuffer = result as ArrayBuffer;
            const uint8Array = new Uint8Array(arrayBuffer);
            const textDecoder = new TextDecoder('utf-8');
            const pdfText = textDecoder.decode(uint8Array);
            
            // Extract readable text from PDF (basic extraction)
            // This will extract text content between PDF markup
            const matches = pdfText.match(/\(([^)]+)\)/g);
            if (matches) {
              text = matches.map(m => m.slice(1, -1)).join(' ');
            }
            
            // Fallback: try to extract any readable ASCII text
            if (!text || text.length < 50) {
              text = pdfText.replace(/[^\x20-\x7E\n]/g, '').trim();
            }
          }
          // Handle DOC/DOCX files
          else if (fileExtension === 'doc' || fileExtension === 'docx') {
            // Basic text extraction for Word documents
            const arrayBuffer = result as ArrayBuffer;
            const uint8Array = new Uint8Array(arrayBuffer);
            const textDecoder = new TextDecoder('utf-8', { fatal: false });
            const docText = textDecoder.decode(uint8Array);
            
            // Extract readable text content
            text = docText
              .replace(/[^\x20-\x7E\n]/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
          }
          
          if (text && text.trim().length > 0) {
            resolve(text);
          } else {
            reject(new Error('No readable text content found. For best results with PDF/DOC files, the document should contain extractable text.'));
          }
        } catch (error) {
          reject(new Error('Failed to extract text from document'));
        }
      };
      
      reader.onerror = () => reject(new Error('Failed to read file'));
      
      // Read text files as text
      if (fileExtension === 'txt') {
        reader.readAsText(file);
      }
      // Read binary files (PDF, DOC, DOCX) as ArrayBuffer
      else {
        reader.readAsArrayBuffer(file);
      }
    });
  };

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];
    setIsProcessing(true);

    try {
      const text = await extractText(file);
      
      if (text.length < 100) {
        toast({
          title: 'Document too short',
          description: 'Please upload a document with more content for analysis.',
          variant: 'destructive',
        });
        return;
      }

      onUpload(file, text);
      
      toast({
        title: 'Document uploaded',
        description: 'Starting AI analysis...',
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: 'Upload failed',
        description: error instanceof Error ? error.message : 'Failed to process document',
        variant: 'destructive',
      });
    } finally {
      setIsProcessing(false);
    }
  }, [onUpload, toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 1,
    disabled: isProcessing,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        glass-effect rounded-lg p-12 border-2 border-dashed cursor-pointer
        transition-all duration-300
        ${isDragActive ? 'border-primary bg-primary/5 scale-105' : 'border-border hover:border-primary/50'}
        ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      <input {...getInputProps()} />
      
      <div className="flex flex-col items-center gap-4 text-center">
        {isProcessing ? (
          <>
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div>
              <p className="text-lg font-semibold">Processing document...</p>
              <p className="text-sm text-muted-foreground mt-1">
                Extracting text content
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse-glow" />
              <div className="relative bg-primary/10 rounded-full p-6">
                {isDragActive ? (
                  <Upload className="w-8 h-8 text-primary animate-bounce" />
                ) : (
                  <FileText className="w-8 h-8 text-primary" />
                )}
              </div>
            </div>
            
            <div>
              <p className="text-lg font-semibold">
                {isDragActive ? 'Drop your document here' : 'Upload Legal Document'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Drag & drop or click to select
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Supports: TXT, PDF, DOC, DOCX
              </p>
            </div>
            
            <Button variant="outline" size="sm" type="button">
              Browse Files
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
