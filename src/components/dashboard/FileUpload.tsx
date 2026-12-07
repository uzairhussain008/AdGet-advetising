
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Upload, X, FileText, Image, Film } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Tooltip } from '@/components/ui/tooltip';

type FileWithPreview = {
  file: File;
  preview: string | null;
  type: 'image' | 'document' | 'video' | 'other';
};

interface FileUploadProps {
  onFileUploadComplete?: (files: FileWithPreview[]) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUploadComplete }) => {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (fileList: FileList) => {
    const newFiles: FileWithPreview[] = [];
    
    Array.from(fileList).forEach(file => {
      // Determine file type
      let type: 'image' | 'document' | 'video' | 'other' = 'other';
      let preview: string | null = null;
      
      if (file.type.startsWith('image/')) {
        type = 'image';
        preview = URL.createObjectURL(file);
      } else if (file.type === 'application/pdf' || 
                file.type.includes('document') || 
                file.type.includes('sheet')) {
        type = 'document';
      } else if (file.type.startsWith('video/')) {
        type = 'video';
        preview = URL.createObjectURL(file);
      }
      
      newFiles.push({ file, preview, type });
    });
    
    setFiles([...files, ...newFiles]);

    toast({
      title: "Files added",
      description: `${newFiles.length} files have been added.`,
    });
  };

  const removeFile = (index: number) => {
    const newFiles = [...files];
    if (newFiles[index].preview) {
      URL.revokeObjectURL(newFiles[index].preview!);
    }
    newFiles.splice(index, 1);
    setFiles(newFiles);
  };

  const getFileIcon = (fileType: string) => {
    if (fileType === 'image') return <Image size={24} className="text-blue-400" />;
    if (fileType === 'document') return <FileText size={24} className="text-green-400" />;
    if (fileType === 'video') return <Film size={24} className="text-purple-400" />;
    return <FileText size={24} className="text-gray-400" />;
  };

  const handleUpload = async () => {
    if (files.length === 0) return;
    
    setIsUploading(true);
    
    // Simulate upload process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsUploading(false);
    
    toast({
      title: "Upload successful",
      description: `${files.length} files have been uploaded to your project.`,
    });
    
    // Call the callback with the files
    if (onFileUploadComplete) {
      onFileUploadComplete([...files]);
    }
    
    // Clear the files after successful upload
    setFiles([]);
  };

  const handleCancel = () => {
    // Clean up any object URLs to prevent memory leaks
    files.forEach(file => {
      if (file.preview) {
        URL.revokeObjectURL(file.preview);
      }
    });
    
    setFiles([]);
  };

  return (
    <div className="space-y-6">
      <div 
        className={`border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center transition-all
          ${isDragging ? 'border-electric bg-electric/10' : 'border-gray-600 hover:border-electric/70'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Upload size={36} className={`mb-3 ${isDragging ? 'text-electric' : 'text-gray-400'}`} />
        <h3 className="text-lg font-medium text-white mb-1">
          {isDragging ? 'Drop files here' : 'Drag and drop files'}
        </h3>
        <p className="text-sm text-gray-400 mb-4">
          or click to browse from your device
        </p>
        <Button 
          variant="outline" 
          onClick={() => document.getElementById('fileInput')?.click()}
          className="bg-transparent border border-electric hover:bg-electric/10 text-white"
        >
          Browse Files
        </Button>
        <input 
          type="file" 
          id="fileInput" 
          multiple 
          className="hidden" 
          onChange={handleFileInput}
        />
        <p className="mt-4 text-xs text-gray-500">Supported formats: Images, PDFs, Word, Excel, Videos</p>
      </div>

      {/* Preview uploaded files */}
      {files.length > 0 && (
        <div>
          <h3 className="text-lg font-medium text-white mb-3">Uploaded Files ({files.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {files.map((file, index) => (
              <div 
                key={index} 
                className="bg-dark-lighter rounded-lg p-3 flex items-start gap-3 group relative"
              >
                {file.preview && file.type === 'image' ? (
                  <div className="h-12 w-12 rounded bg-dark overflow-hidden flex-shrink-0">
                    <img 
                      src={file.preview} 
                      alt={file.file.name}
                      width={48}
                      height={48}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-12 w-12 rounded bg-dark flex items-center justify-center flex-shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                )}
                
                <div className="flex-grow min-w-0">
                  <p className="text-white text-sm font-medium truncate">{file.file.name}</p>
                  <p className="text-gray-400 text-xs">
                    {(file.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                
                <Tooltip text="Remove file">
                  <button 
                    onClick={() => removeFile(index)}
                    className="text-gray-500 hover:text-white absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={18} />
                  </button>
                </Tooltip>
              </div>
            ))}
          </div>
          
          <div className="mt-4 flex gap-3 justify-end">
            <Button 
              variant="outline" 
              className="text-gray-300 border-gray-600 hover:bg-dark-lighter"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button 
              className="bg-electric hover:bg-electric-dark"
              onClick={handleUpload}
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Upload Files'}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
