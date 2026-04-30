import { useState } from 'react';
import { Upload, X, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  status: 'pending' | 'uploading' | 'success' | 'error';
  progress: number;
  error?: string;
}

interface ScaffoldingUploaderProps {
  onClose: () => void;
  onUploadComplete?: () => void;
}

export default function ScaffoldingUploader({ onClose, onUploadComplete }: ScaffoldingUploaderProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const uploadMutation = trpc.scaffolding.upload.useMutation();

  const acceptedTypes = [
    'text/plain',
    'application/json',
    'text/html',
    'application/zip',
    'application/x-zip-compressed',
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      handleFiles(selectedFiles);
    }
  };

  const handleFiles = (fileList: File[]) => {
    const newFiles: UploadedFile[] = fileList
      .filter(file => acceptedTypes.includes(file.type) || file.name.endsWith('.zip'))
      .map(file => ({
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'pending' as const,
        progress: 0,
      }));

    setFiles(prev => [...prev, ...newFiles]);
    uploadFiles(fileList.filter(file => acceptedTypes.includes(file.type) || file.name.endsWith('.zip')));
  };

  const uploadFiles = async (filesToUpload: File[]) => {
    for (const file of filesToUpload) {
      const fileIndex = files.findIndex(f => f.name === file.name);
      
      try {
        // Update status to uploading
        setFiles(prev => {
          const updated = [...prev];
          updated[fileIndex].status = 'uploading';
          return updated;
        });

        // Read file content
        const content = await file.text();

        // Simulate upload progress
        for (let i = 0; i < 100; i += 10) {
          await new Promise(resolve => setTimeout(resolve, 100));
          setFiles(prev => {
            const updated = [...prev];
            updated[fileIndex].progress = i;
            return updated;
          });
        }

        // Call server to process scaffolding
        await uploadMutation.mutateAsync({
          fileName: file.name,
          fileType: file.type,
          fileSize: file.size,
          content,
        });

        // Mark as success
        setFiles(prev => {
          const updated = [...prev];
          updated[fileIndex].status = 'success';
          updated[fileIndex].progress = 100;
          return updated;
        });
        
        // Show success notification
        console.log(`Successfully uploaded ${file.name} to Synthia`);
      } catch (error) {
        const errorMsg = error instanceof Error ? error.message : 'Upload failed';
        setFiles(prev => {
          const updated = [...prev];
          updated[fileIndex].status = 'error';
          updated[fileIndex].error = errorMsg;
          return updated;
        });
        console.error(`Error uploading ${file.name}:`, errorMsg);
      }
    }
  };

  const removeFile = (fileName: string) => {
    setFiles(prev => prev.filter(f => f.name !== fileName));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const allComplete = files.length > 0 && files.every(f => f.status === 'success' || f.status === 'error');

  return (
    <div className="phone-container bg-gradient-cosmic">
      {/* Header */}
      <div className="safe-area-top px-4 py-4 flex justify-between items-center border-b border-border/30">
        <h2 className="text-xl font-bold glow-text">Upload Scaffolding</h2>
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-primary"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
        {/* Upload area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`nebula-card p-8 border-2 border-dashed transition-all cursor-pointer ${
            isDragging
              ? 'border-primary/50 bg-primary/5'
              : 'border-border/50 hover:border-primary/30'
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="text-4xl text-primary">
              <Upload className="w-12 h-12" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-semibold text-foreground">Drop files here or click to select</h3>
              <p className="text-xs text-muted-foreground">
                Supported: .txt, .json, .html, .zip
              </p>
              <p className="text-xs text-muted-foreground">
                Max 100MB per file
              </p>
            </div>
            <input
              type="file"
              multiple
              onChange={handleFileSelect}
              accept=".txt,.json,.html,.zip"
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input">
              <Button asChild className="btn-luminous cursor-pointer">
                <span>Select Files</span>
              </Button>
            </label>
          </div>
        </div>

        {/* File list */}
        {files.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase">
              Uploaded Files ({files.length})
            </h3>
            <div className="space-y-2">
              {files.map((file) => (
                <div key={file.name} className="nebula-card p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        {file.status === 'success' && (
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        )}
                        {file.status === 'error' && (
                          <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                        )}
                        {file.status === 'uploading' && (
                          <Loader2 className="w-4 h-4 text-primary animate-spin flex-shrink-0" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                    </div>
                    {file.status !== 'uploading' && (
                      <Button
                        onClick={() => removeFile(file.name)}
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  {/* Progress bar */}
                  {file.status === 'uploading' && (
                    <div className="space-y-1">
                      <div className="w-full bg-border/30 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary to-secondary h-full transition-all"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground text-right">{file.progress}%</p>
                    </div>
                  )}

                  {/* Error message */}
                  {file.status === 'error' && file.error && (
                    <p className="text-xs text-destructive">{file.error}</p>
                  )}

                  {/* Success message */}
                  {file.status === 'success' && (
                    <p className="text-xs text-primary">Scaffolding analyzed and stored</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Info box */}
        <div className="nebula-card border-primary/30 bg-gradient-to-r from-primary/5 to-secondary/5 space-y-2">
          <p className="text-xs text-muted-foreground">
            <span className="font-semibold text-primary">How it works:</span> Upload your scaffolding documents (HTML, JSON, text). The system will analyze the structure, learn the patterns, and generate personalized apps and widgets tailored to your awareness profile.
          </p>
        </div>
      </div>

      {/* Bottom actions */}
      <div className="safe-area-bottom px-4 py-4 border-t border-border/30 space-y-3">
        {allComplete && (
          <Button
            onClick={() => {
              onUploadComplete?.();
              onClose();
            }}
            className="w-full btn-luminous"
          >
            Done
          </Button>
        )}
        <Button
          onClick={onClose}
          variant="outline"
          className="w-full nebula-card"
        >
          Close
        </Button>
      </div>
    </div>
  );
}
